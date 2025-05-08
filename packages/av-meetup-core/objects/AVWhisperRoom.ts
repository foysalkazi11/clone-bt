import {
  DataPublishOptions,
  RemoteParticipant,
  Room,
  RoomEvent,
} from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";
import { AVWhisperParticipant } from "./AVWhisperParticipant";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import {
  AvRoomDataChannelTopics,
  DataMessagewhisperInterface,
  //MeetupDataChannelEvents,
  MeetupDataChannelwhisperEvents,
  WhisperControlActions,
} from "@av-meetup-react/types";
//import { WhisperControlActions } from "@av-meetup-react/types";

import { useMeetupActions } from "@av-meetup-react/contexts";
export interface IWhisperParticipant {
  id: string;
  unmute(): void;
  mute(): void;
  close(): void;
}

export interface IWhisperRoom {
  startWhisper(id: string): void;
  stopWhisper(id: string): void;
  addParticipant(id: string): void;
  removeParticipant(id: string): void;
  emitDataMessage<EventType extends keyof MeetupDataChannelwhisperEvents>(
    event: EventType,
    data: MeetupDataChannelwhisperEvents[EventType],
    options?: DataPublishOptions,
  ): Promise<void>;
}

export interface IWhisperDataMessage {
  payload: Uint8Array;
  participant?: RemoteParticipant;
  kind?: DataPacket_Kind;
  topic?: string;
}

export class AVWhisperRoom {
  private participants: Map<string, AVWhisperParticipant> = new Map();
  private eventEmitter = new RxTypedEmitter<MeetupDataChannelwhisperEvents>();
  //private actions = useMeetupActions();\
  private dataChannel: RTCDataChannel | null = null; // WebRTC DataChannel
  private currentWhisperTarget: string | null = null; //  Track active whisper target
  private remoteMediaStream: MediaStream; // Declare it as a class property
  // private peerConnections: Map<string, RTCPeerConnection> = new Map();
  private receivedWhisperOffers: Set<string> = new Set();

  private actions!: ReturnType<typeof useMeetupActions>; //  Define actions property

  constructor(
    private readonly room: Room,
    private readonly container: HTMLDivElement,
    actions: ReturnType<typeof useMeetupActions>, // Inject actions
  ) {
    this.actions = actions; //  Explicitly assign actions inside constructor
    this.remoteMediaStream = new MediaStream();
    this.room.on(RoomEvent.Connected, this.onConnect);
    this.room.remoteParticipants.forEach((item) => {
      this.addParticipant(item.identity);
      console.log(" constructor this.room.state === connected", item.identity);
      if (this.room.state === "connected") {
        this.onConnect(); // 🔹 Ensure it runs if already connected
      }
    });
  }



  async startWhisper(id: string) {
    console.log(" Starting Whisper with:", id);

    let participant = this.participants.get(id);
    console.log("participant in av whisper room for whisper --", participant);

    if (!participant) {
      console.error(` No participant found with ID: ${id}`);
      return;
    }

    //  Unmute participant when whisper starts
    participant.unmute();

    console.log(` Sending whisper-start signal to: ${id}`);
    this.emitDataMessage(
      "whisper-start",
      { action: WhisperControlActions.Start, targetId: id },
      { reliable: true, destinationIdentities: [id] },
    );
  }

  stopWhisper(id: string) {
    console.log(" Stopping Whisper with:", id);

    let participant = this.participants.get(id);

    if (!participant) {
      console.error(` No participant found with ID: ${id}`);
      return;
    }

    //  Mute participant when whisper stops
    participant.mute();

    console.log(` Sending whisper-stop signal to: ${id}`);
    this.emitDataMessage(
      "whisper-stop",
      { action: WhisperControlActions.Stop },
      { reliable: true, destinationIdentities: [id] },
    );
  }

  startWhisperReceiver(id: string) {
    console.log("Starting Whisper Receiver for:", id);
    //
    // this.actions.disableMicrophone(); // Mute self
    // console.log("Microphone disabled for whisper.");

    const getPeerConnection = (
      identity: string
    ): { participant: AVWhisperParticipant; peerConnection: RTCPeerConnection } | undefined => {
      const participant = this.participants.get(identity);

      if (!participant) {
        console.error(`No participant found with ID: ${identity}`);
        return;
      }

      const peerConnection = participant.getPeerConnection();

      if (!peerConnection) {
        console.error(`No peer connection found for whisper target: ${identity}`);
        return;
      }

      return { participant, peerConnection };
    };

    const result = getPeerConnection(id);

    if (!result) {
      return;
    }

    const { participant, peerConnection } = result;

    console.log("Using existing PeerConnection for whisper target:", peerConnection);

    // Ensure participant is unmuted
    participant.unmute();

    console.log("Remote audio track setup completed.");
    this.currentWhisperTarget = id;
  }


  stopWhisperreciver(id: string) {
    console.log(" Stopping Whisper Receiver, restoring normal audio");

    //  Enable local microphone
    this.actions.enableMicrophone();
    console.log(" Microphone enabled after whisper");

    //  Resubscribe to all remote participants' normal audio
    for (const participant of this.room.remoteParticipants.values()) {
      for (const publication of participant.audioTrackPublications.values()) {
        publication.setSubscribed(true);
        console.log(
          ` Resubscribed to normal audio for ${participant.identity}`,
        );
      }
    }

    //  Mute all whisper remote audio tracks
    for (const participant of this.participants.values()) {
      if (participant.remoteAudioTrack) {
        participant.remoteAudioTrack.enabled = false;
        console.log(
          ` Muted whisper audio for participant: ${participant.identity}`,
        );
      }
    }
    let participant = this.participants.get(id);

    if (!participant) {
      console.error(` No participant found with ID: ${id}`);
      return;
    }

    //  Ensure participant is unmuted
    participant.unmute();
    //  Clear active whisper target
    this.currentWhisperTarget = null;
  }

  // Handles Room Connection Events
  private onConnect = () => {
    console.log("Handles Room Connection Events");
    this.room
      .on(RoomEvent.ParticipantConnected, (participant) => {
        console.log(" New Participant Connected:", participant.identity);
        this.onParticipantConnected(participant);
      })
      .on(RoomEvent.ParticipantDisconnected, this.onParticipantDisconnected)
      .on(RoomEvent.DataReceived, (payload, participant, kind, topic) => {
        console.log(" Data Received - Topic:", topic, "Payload:", payload);
        this.onDataReceived(payload, participant, kind, topic);
      })
      .once(RoomEvent.Disconnected, this.onDisconnect);
  };

  // Handles Room Disconnection
  public onDisconnect = () => {
    this.room
      .off(RoomEvent.ParticipantConnected, this.onParticipantConnected)
      .off(RoomEvent.ParticipantDisconnected, this.onParticipantDisconnected)
      .off(RoomEvent.DataReceived, this.onDataReceived);
  };

  // When a new participant joins
  private onParticipantConnected = (participant: RemoteParticipant) => {
    this.addParticipant(participant.identity);

    // console.log("startWhisper onParticipantConnected");
  };

  // When a participant leaves
  private onParticipantDisconnected = (participant: RemoteParticipant) => {
    this.removeParticipant(participant.identity);
  };

  private addParticipant(id: string) {
    console.log("Adding Participant:", id);

    if (!this.participants.has(id)) {
      const participant = new AVWhisperParticipant(id, this.container);
      this.participants.set(id, participant);

      participant.offerSubject.subscribe(async (offer) => {
        const peerConnection = participant.getPeerConnection();
        if (!peerConnection) {
          console.error("peerConnection is undefined, cannot create offer");
          return;
        }

        try {
          await participant.createOffer(peerConnection, offer);
        } catch (err) {
          console.error("Error creating offer:", err);
        }
      });

      participant.iceCandidateSubject.subscribe((candidate) => {
        console.log(`ICE Candidate detected for ID: ${id}:`, candidate);

        if (!candidate) {
          console.warn("No ICE Candidate received.");
          return;
        }

        // Call the addIceCandidate method from AVWhisperParticipant
        participant.addIceCandidate(candidate).catch((err) => {
          console.error("Error adding ICE Candidate:", err);
        });
      });

      participant.connect();
      setTimeout(() => {
        const peerConnection = participant.getPeerConnection();
        if (peerConnection) {
          const participant = this.participants.get(id);
          const peerConnection = participant?.getPeerConnection();
          console.log(`Stored PeerConnection for ${id}`);
        } else {
          console.error(`Failed to get PeerConnection for ${id}`);
        }
      }, 1000); // Wait for connection to establish before storing
    }
  }

  // private onOfferGenerate = (id: string, offer: RTCSessionDescriptionInit) => {
  //   console.log("onOfferGenerate Triggered for:", id, "Offer:", offer);
  //   if (this.receivedWhisperOffers.has(id)) {
  //     console.warn(` Whisper Offer already received for ${id}, skipping.`);
  //     return;
  //   }
  //   if (!offer || typeof offer !== "object" || !offer.sdp || !offer.type) {
  //     console.error("Invalid SDP Offer structure:", offer);
  //     return;
  //   }
  //
  //   console.log("emitDataMessage whisper-offer");
  //
  //   this.emitDataMessage(
  //     "whisper-offer",
  //     {
  //       action: WhisperControlActions.Offer,
  //       offer: JSON.stringify(offer), //  Now ensuring it's a proper RTCSessionDescriptionInit object
  //     },
  //     {
  //       reliable: true,
  //       destinationIdentities: [id],
  //     },
  //   );
  // };

  private onIceCandadatesGenerate = (
    id: string,
    candidate: RTCIceCandidateInit,
  ) => {
    if (!candidate) {
      console.warn(" No ICE Candidate to send.");
      return;
    }
    console.log(` Sending ICE Candidate to ${id}:`, candidate);
    this.emitDataMessage(
      "whisper-ice",
      { action: WhisperControlActions.IceCandidate, candidate },
      { reliable: true, destinationIdentities: [id] },
    );
  };

  /** Remove a participant */
  private removeParticipant = (id: string) => {
    const remoteParticipant = this.participants.get(id);
    if (remoteParticipant) {
      remoteParticipant.close();
      this.participants.delete(id);
    }
  };
  private pendingIceCandidates: Map<string, RTCIceCandidateInit[]> = new Map(); // Store ICE candidates before remote description is set

  private onDataReceived = async (
    payload: Uint8Array,
    participant?: RemoteParticipant,
    kind?: DataPacket_Kind,
    topic?: string,
  ) => {
    console.log(" onDataReceived Triggered - Topic:", topic);

    if (topic === AvRoomDataChannelTopics.WhisperEvents) {
      try {
        const decodedMessage = new TextDecoder().decode(payload);
        const message: DataMessagewhisperInterface<any> =
          JSON.parse(decodedMessage);
        console.log(" Received Whisper Data:", message);

        if (!participant) {
          console.error(
            " No participant found for the whisper event.onDataReceived",
          );
          return;
        }
        const senderIdentity = participant.identity;
        console.log(`🔹 Whisper Sender Identity: ${senderIdentity}`);
        if (!this.room.localParticipant) {
          console.error(
            " eventEmitter is not initialized! Cannot send message.",
          );
          return;
        }

        //  Ensure PeerConnection Exists
        let whisperParticipant = this.participants.get(participant.identity);
        if (!whisperParticipant) {
          console.log(`Creating new AVWhisperParticipant for ${participant.identity}`);
          whisperParticipant = new AVWhisperParticipant(participant.identity, this.container);
          this.participants.set(participant.identity, whisperParticipant);

          const peerConnection = whisperParticipant.getPeerConnection();

          if (!peerConnection) {
            console.error("Failed to create/get PeerConnection from whisperParticipant.");
            return;
          }

          // ICE candidate storage if needed before setting remote description
          this.pendingIceCandidates.set(participant.identity, []);

          // Set up offer handler once
          whisperParticipant.offerSubject.subscribe(async (offer) => {
            try {
              await whisperParticipant!.createOffer(peerConnection, offer);
            } catch (err) {
              console.error("Error creating offer:", err);
            }
          });

          // Track handling
          peerConnection.ontrack = (event: RTCTrackEvent) => {
            console.log('Remote track received:', event.track);

            if (event.track.kind === "audio") {
              const identity = participant.identity || event.track.id;
              let audioElement = document.getElementById(`whisper-audio-${identity}`) as HTMLAudioElement;

              if (!audioElement) {
                audioElement = document.createElement("audio");
                audioElement.id = `whisper-audio-${identity}`;
                audioElement.autoplay = true;
                audioElement.muted = false;
                audioElement.setAttribute("playsinline", "true");
                document.body.appendChild(audioElement);
              }

              const remoteMediaStream = new MediaStream([event.track]);
              audioElement.srcObject = remoteMediaStream;
              this.remoteMediaStream.addTrack(event.track);

              try {
                audioElement.play();
              } catch (err) {
                console.warn("Failed to autoplay audio:", err);
              }

              console.log("🎧 Playing whisper audio from:", identity);
            }
          };

          // ICE candidate handler
          peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
              console.log("Sending ICE Candidate:", event.candidate);
              this.emitDataMessage(
                "whisper-ice",
                {
                  action: WhisperControlActions.IceCandidate,
                  candidate: event.candidate,
                },
                {
                  reliable: true,
                  destinationIdentities: [participant.identity],
                },
              );
            }
          };
        } else {
          console.log(`AVWhisperParticipant already exists for ${participant.identity}`);
        }


        //  Handle SDP Offer
        if (message.event === "whisper-offer") {
          console.log(" Processing Whisper Offer...");

          let { offer } = message.data;

          if (typeof offer === "string") {
            try {
              offer = JSON.parse(offer);
            } catch (error) {
              console.error(" Invalid JSON SDP Offer:", offer);
              return;
            }
          }

          if (
            !offer ||
            typeof offer !== "object" ||
            !offer.sdp ||
            !offer.type
          ) {
            console.error(" Invalid SDP Offer structure:", offer);
            return;
          }

          try {
            console.log(" Setting Remote Description with SDP Offer:", offer);
            const peerConnection = whisperParticipant.getPeerConnection();

            await peerConnection?.setRemoteDescription(
              new RTCSessionDescription(offer),
            );
            this.receivedWhisperOffers.add(participant.identity);
            console.log(
              ` Marked ${participant.identity} as having received a whisper offer.`,
            );

            console.log(" Remote Description Set Successfully");

            //  Process pending ICE candidates after setting remote description
            if (this.pendingIceCandidates.has(participant.identity)) {
              for (const candidate of this.pendingIceCandidates.get(
                participant.identity,
              ) || []) {
                try {
                  await peerConnection?.addIceCandidate(
                    new RTCIceCandidate(candidate),
                  );
                  console.log(" ICE Candidate added from queue:", candidate);
                } catch (error) {
                  console.error(" Error adding queued ICE Candidate:", error);
                }
              }
              this.pendingIceCandidates.delete(participant.identity); // Clear stored candidates
            }

            console.log(" Creating SDP Answer...");
            const answer = await peerConnection?.createAnswer();
            await peerConnection?.setLocalDescription(answer);
            console.log(" Local SDP Answer Set Successfully");

            this.emitDataMessage(
              "whisper-answer",
              {
                action: WhisperControlActions.Answer,
                answer: JSON.stringify(answer),
              },
              { reliable: true, destinationIdentities: [participant.identity] },
            );
          } catch (error) {
            console.error(" Error setting Remote Description:", error, offer);
          }
        } else if (message.event === "whisper-answer") {
          console.log(" Processing Whisper Answer...");
          const { answer } = message.data;

          const whisperParticipant = this.participants.get(participant.identity);
          if (!whisperParticipant) {
            console.error(" WhisperParticipant not found for:", participant.identity);
            return;
          }

          try {
            await whisperParticipant.addAnswer(answer);
          } catch (err) {
            console.error(" Error while applying whisper answer via addAnswer:", err);
          }
        }


        //  Handle ICE Candidates
        else if (message.event === "whisper-ice") {
          const { candidate } = message.data;
          console.log(" Received ICE Candidate:", candidate);

          if (!candidate) {
            console.warn(" No ICE Candidate received.");
            return;
          }
          const peerConnection = whisperParticipant.getPeerConnection();

          if (peerConnection?.remoteDescription) {
            try {
              await peerConnection.addIceCandidate(
                new RTCIceCandidate(candidate),
              );
              console.log(" ICE Candidate added successfully.");
            } catch (error) {
              console.error(" Error adding ICE Candidate:", error);
            }
          } else {
            console.warn(
              " Storing ICE Candidate because remoteDescription is not set yet:",
              candidate,
            );
            if (!this.pendingIceCandidates.has(participant.identity)) {
              this.pendingIceCandidates.set(participant.identity, []);
            }
            this.pendingIceCandidates
              .get(participant.identity)
              ?.push(candidate);
          }
        } else if (message.event === "whisper-start") {
          console.log(
            `🎤 Whisper Start received for ${message.data.targetId}`,
            senderIdentity,
          );

          //  Ensure PeerConnection exists for the sender
          const whisperPeerConnection = whisperParticipant.getPeerConnection();

          if (!whisperPeerConnection) {
            console.error(
              ` No existing peer connection for whisper sender: ${senderIdentity}`,
            );
            return;
          }

          console.log(` Found PeerConnection for sender: ${senderIdentity}`);

          //  Start listening for audio from the whisper sender working ayes
          this.startWhisperReceiver(senderIdentity);
        }

        //  Handle Whisper Stop
        else if (message.event === "whisper-stop") {
          console.log(` Whisper Stop received`);
          this.stopWhisperreciver(senderIdentity);
        }

        //  Handle Whisper Message
        else if (message.event === "whisper-message") {
          console.log(" Whisper Message Received:", message.data.text);
        }

        //  Emit event to eventEmitter
        if (this.eventEmitter) {
          this.eventEmitter.emit(message.event, {
            payload: message.data,
            participant,
            kind,
            topic,
          });
        }
      } catch (error) {
        console.error(" Error decoding eventEmitter message:", error);
      }
    }
  };

  /** Send WebRTC Signaling Data */
  async emitDataMessage<EventType extends keyof MeetupDataChannelwhisperEvents>(
    event: EventType,
    data: MeetupDataChannelwhisperEvents[EventType],
    options: DataPublishOptions = {
      reliable: true,
      topic: AvRoomDataChannelTopics.WhisperEvents,
    },
  ) {
    if (!this.room || this.room.state !== "connected") {
      console.error(
        "Cannot send eventEmitter message: Room is not connected.",
        this.room,
        this.room.state,
      );
      return;
    }
    const message = JSON.stringify({ event, data });
    options.topic = AvRoomDataChannelTopics.WhisperEvents;
    if (this.room) {
      const { localParticipant } = this.room;
      try {
        await localParticipant.publishData(
          new TextEncoder().encode(message),
          options,
        );
      } catch (error) {
        console.error("Error sending eventEmitter message:", error);
      }
    }
  }

  /** Close and cleanup */
  public close() {
    const participantIds = Array.from(this.participants.keys());

    for (const id of participantIds) {
      this.removeParticipant(id);
    }
  }
}
