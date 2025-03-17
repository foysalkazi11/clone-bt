import {
  DataPublishOptions,
  RemoteParticipant,
  Room,
  RoomEvent,
} from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";
import { Subject } from "rxjs";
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

import { useMeetupActions, useMeetupState } from "@av-meetup-react/contexts";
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
  private currentWhisperTarget: string | null = null; // ✅ Track active whisper target
  private peerConnections: Map<string, RTCPeerConnection> = new Map();
  private receivedWhisperOffers: Set<string> = new Set();

  private actions!: ReturnType<typeof useMeetupActions>; // ✅ Define actions property

  constructor(
    private readonly room: Room,
    private readonly container: HTMLDivElement,
    actions: ReturnType<typeof useMeetupActions>, // Inject actions
  ) {
    this.actions = actions; // ✅ Explicitly assign actions inside constructor

    this.room.on(RoomEvent.Connected, this.onConnect);
    this.room.remoteParticipants.forEach((item) => {
      this.addParticipant(item.identity);
      console.log(" constructor this.room.state === connected", item.identity);
      if (this.room.state === "connected") {
        this.onConnect(); // 🔹 Ensure it runs if already connected
      }
    });
  }

  // async startWhisper(id: string) {
  //   console.log("🔊 Starting Whisper with:", id);

  //   const selfId = this.room.localParticipant.identity;
  //   console.log("🆔 Self Participant ID:", selfId);

  //   let participant = this.participants.get(id);

  //   // ✅ Stop previous whisper if it's active
  //   if (this.currentWhisperTarget && this.currentWhisperTarget !== id) {
  //     console.log(
  //       `🛑 Stopping previous whisper with: ${this.currentWhisperTarget}`,
  //     );
  //     this.stopWhisper(this.currentWhisperTarget);
  //   }

  //   this.actions.disableMicrophone(); // ✅ Mute self

  //   // ✅ Retrieve existing PeerConnection
  //   let peerConnection = this.peerConnections.get(id);
  //   if (!peerConnection) {
  //     console.error(
  //       `❌ No existing PeerConnection found for whisper target: ${id}`,
  //     );
  //     // return;
  //   }
  //   // let audioElement = document.getElementById(
  //   //   `whisper-audio-${id}`,
  //   // ) as HTMLAudioElement;
  //   // console.log(`🔄 whisper-audio`, audioElement);
  //   // if (audioElement) {
  //   //   audioElement.muted = false; // 🔊 Unmute the audio
  //   //   console.log(`🔊 Unmuted Whisper Audio for ${id}`);
  //   // }
  //   // console.log(`🔄 Using existing PeerConnection for whisper target: ${id}`);

  //   // ✅ Ensure DataChannel is open before sending messages
  //   if (participant?.dataChannel?.readyState === "open") {
  //     participant.sendMessage(`📢 Whisper started sendMessage with ${id}`);
  //   } else if (participant?.dataChannel) {
  //     console.warn("⚠️ DataChannel not open, waiting for it to establish...");
  //     participant.dataChannel.onopen = () => {
  //       console.log("✅ DataChannel is now open. Sending message...");
  //       participant.sendMessage(`📢 Whisper sendMessage started with ${id}`);
  //     };
  //   } else {
  //     console.error(
  //       "❌ Participant or DataChannel is undefined. Cannot send message.",
  //     );
  //   }

  //   // ✅ Store the new whisper target
  //   this.currentWhisperTarget = id;
  //   participant?.unmute();
  //   // ✅ Emit Whisper Start Signal
  //   console.log("📡 Sending whisper-start signal to:", id);
  //   this.emitDataMessage(
  //     "whisper-start",
  //     { action: WhisperControlActions.Start, targetId: id },
  //     { reliable: true, destinationIdentities: [id] },
  //   );
  // }

  // stopWhisper(id: string) {
  //   console.log("🛑 Stopping Whisper with:", id);

  //   if (this.currentWhisperTarget !== id) {
  //     console.log(
  //       `🚫 Not stopping whisper. Active whisper is with ${this.currentWhisperTarget}`,
  //     );
  //     return; // ✅ Only stop if it's the active whisper
  //   }

  //   // ✅ Enable local microphone
  //   this.actions.enableMicrophone();
  //   console.log("🔊 Microphone enabled after stopping whisper");

  //   // ✅ Retrieve participant and mute their remote audio track
  //   let participant = this.participants.get(id);

  //   participant?.mute();
  //   // ✅ Resubscribe to the participant’s normal audio stream
  //   for (const remoteParticipant of this.room.remoteParticipants.values()) {
  //     if (remoteParticipant.identity === id) {
  //       for (const publication of remoteParticipant.audioTrackPublications.values()) {
  //         publication.setSubscribed(true);
  //         console.log(
  //           `✅ Resubscribed to normal audio for ${remoteParticipant.identity}`,
  //         );
  //       }
  //     }
  //   }

  //   // ✅ Clear active whisper target
  //   this.currentWhisperTarget = null;

  //   // ✅ Emit Whisper Stop Signal only to the target participant
  //   console.log("📡 Sending whisper-stop signal to:", id);
  //   this.emitDataMessage(
  //     "whisper-stop",
  //     { action: WhisperControlActions.Stop },
  //     { reliable: true, destinationIdentities: [id] },
  //   );
  // }
  async startWhisper(id: string) {
    console.log("🔊 Starting Whisper with:", id);

    let participant = this.participants.get(id);

    if (!participant) {
      console.error(`❌ No participant found with ID: ${id}`);
      return;
    }

    // ✅ Unmute participant when whisper starts
    participant.unmute();

    console.log(`📡 Sending whisper-start signal to: ${id}`);
    this.emitDataMessage(
      "whisper-start",
      { action: WhisperControlActions.Start, targetId: id },
      { reliable: true, destinationIdentities: [id] },
    );
  }

  stopWhisper(id: string) {
    console.log("🛑 Stopping Whisper with:", id);

    let participant = this.participants.get(id);

    if (!participant) {
      console.error(`❌ No participant found with ID: ${id}`);
      return;
    }

    // ✅ Mute participant when whisper stops
    participant.mute();

    console.log(`📡 Sending whisper-stop signal to: ${id}`);
    this.emitDataMessage(
      "whisper-stop",
      { action: WhisperControlActions.Stop },
      { reliable: true, destinationIdentities: [id] },
    );
  }

  // startWhisperreciver(id: string) {
  //   console.log("🔊 Starting Whisper Receiver for:", id);

  //   this.actions.disableMicrophone(); // ✅ Mute self
  //   console.log("🔇 Microphone disabled for whisper.");

  //   // ✅ Retrieve existing PeerConnection
  //   let peerConnection = this.peerConnections.get(id);
  //   if (!peerConnection) {
  //     console.error(`❌ No existing peer connection for whisper target: ${id}`);
  //     return;
  //   }

  //   console.log(
  //     "🔄 Using existing PeerConnection for whisper target:",
  //     peerConnection,
  //   );
  //   let participant = this.participants.get(id);
  //   console.log(
  //     "🔄 Using existing participant for whisper target:",
  //     participant,
  //   );
  //   if (!participant) {
  //     console.error(`❌ No participant found with ID: ${id}`);
  //     return;
  //   }

  //   // ✅ Listen for track events
  //   peerConnection.ontrack = (event) => {
  //     console.log("🔊 Remote audio track received:", event.track);

  //     if (event.track.kind === "audio") {
  //       console.log("📢 Received audio track details", event.track);

  //       let participant = this.participants.get(id);
  //       if (!participant) {
  //         console.error(`❌ No participant found with ID: ${id}`);
  //         return;
  //       }
  //       participant?.unmute();
  //       console.log(
  //         "🔇 Muted remote audio track on arrival.participant.remoteAudioTrack  startWhisperreciver",
  //         participant.remoteAudioTrack,
  //       );

  //       console.log("🎧 Playing whisper audio from:", id);
  //     } else {
  //       console.warn("⚠️ Received non-audio track:", event.track.kind);
  //     }
  //   };
  //   participant.unmute();

  //   console.log("🔊 Remote audio track setup completed.");
  //   this.currentWhisperTarget = id;
  // }

  // stopWhisperreciver() {
  //   console.log("🛑 Stopping Whisper Receiver, restoring normal audio");

  //   // ✅ Enable local microphone
  //   this.actions.enableMicrophone();
  //   console.log("🔊 Microphone enabled after whisper");

  //   // ✅ Resubscribe to all remote participants' normal audio
  //   for (const participant of this.room.remoteParticipants.values()) {
  //     for (const publication of participant.audioTrackPublications.values()) {
  //       publication.setSubscribed(true);
  //       console.log(
  //         `✅ Resubscribed to normal audio for ${participant.identity}`,
  //       );
  //     }
  //   }

  //   // ✅ Mute all whisper remote audio tracks
  //   for (const participant of this.participants.values()) {
  //     if (participant.remoteAudioTrack) {
  //       participant.remoteAudioTrack.enabled = false;
  //       participant.mute();
  //       console.log(
  //         `🔇 Muted whisper audio for participant: ${participant.identity}`,
  //       );
  //     }
  //   }

  //   // ✅ Clear active whisper target
  //   this.currentWhisperTarget = null;
  // }
  startWhisperreciver(id: string) {
    console.log("🔊 Starting Whisper Receiver for:", id);

    this.actions.disableMicrophone(); // ✅ Mute self
    console.log("🔇 Microphone disabled for whisper.");

    // ✅ Retrieve existing PeerConnection
    let peerConnection = this.peerConnections.get(id);
    if (!peerConnection) {
      console.error(`❌ No existing peer connection for whisper target: ${id}`);
      return;
    }

    console.log(
      "🔄 Using existing PeerConnection for whisper target:",
      peerConnection,
    );
    let participant = this.participants.get(id);

    if (!participant) {
      console.error(`❌ No participant found with ID: ${id}`);
      return;
    }

    // ✅ Listen for track events
    // peerConnection.ontrack = (event) => {
    //   console.log("🔊 Remote audio track received:", event.track);

    //   if (event.track.kind === "audio") {
    //     console.log("📢 Received audio track details", event.track);

    //     let participant = this.participants.get(id);
    //     if (!participant) {
    //       console.error(`❌ No participant found with ID: ${id}`);
    //       return;
    //     }

    //     // ✅ Store remote track reference for mute/unmute control
    //     participant.remoteAudioTrack = event.track;
    //     event.track.enabled = true; // ✅ Unmute the track

    //     console.log("🔊 Unmuted remote audio track on arrival.");

    //     // ✅ Unmute the audio element in the container
    //     const audioElement = this.container.querySelector(
    //       "audio",
    //     ) as HTMLAudioElement;
    //     if (audioElement) {
    //       audioElement.muted = false;
    //       console.log("🔊 Audio element unmuted.");
    //     } else {
    //       console.warn("⚠️ No audio element found in container.");
    //     }
    //   } else {
    //     console.warn("⚠️ Received non-audio track:", event.track.kind);
    //   }
    // };

    // ✅ Ensure participant is unmuted
    participant.unmute();

    console.log("🔊 Remote audio track setup completed.");
    this.currentWhisperTarget = id;
  }
  stopWhisperreciver() {
    console.log("🛑 Stopping Whisper Receiver, restoring normal audio");

    // ✅ Enable local microphone
    this.actions.enableMicrophone();
    console.log("🔊 Microphone enabled after whisper");

    // ✅ Resubscribe to all remote participants' normal audio
    for (const participant of this.room.remoteParticipants.values()) {
      for (const publication of participant.audioTrackPublications.values()) {
        publication.setSubscribed(true);
        console.log(
          `✅ Resubscribed to normal audio for ${participant.identity}`,
        );
      }
    }

    // ✅ Mute all whisper remote audio tracks
    for (const participant of this.participants.values()) {
      if (participant.remoteAudioTrack) {
        participant.remoteAudioTrack.enabled = false;
        console.log(
          `🔇 Muted whisper audio for participant: ${participant.identity}`,
        );
      }
    }

    // ✅ Mute the audio element in the container
    const audioElement = this.container.querySelector(
      "audio",
    ) as HTMLAudioElement;
    if (audioElement) {
      audioElement.muted = true;
      console.log("🔇 Audio element muted.", audioElement);
    } else {
      console.warn("⚠️ No audio element found in container.");
    }

    // ✅ Clear active whisper target
    this.currentWhisperTarget = null;
  }

  /** Handles Room Connection Events */
  private onConnect = () => {
    console.log("Handles Room Connection Events");
    this.room
      .on(RoomEvent.ParticipantConnected, (participant) => {
        console.log("👥 New Participant Connected:", participant.identity);
        this.onParticipantConnected(participant);
      })
      .on(RoomEvent.ParticipantDisconnected, this.onParticipantDisconnected)
      .on(RoomEvent.DataReceived, (payload, participant, kind, topic) => {
        console.log(" Data Received - Topic:", topic, "Payload:", payload);
        this.onDataReceived(payload, participant, kind, topic);
      })
      .once(RoomEvent.Disconnected, this.onDisconnect);
  };

  /** Handles Room Disconnection */
  public onDisconnect = () => {
    this.room
      .off(RoomEvent.ParticipantConnected, this.onParticipantConnected)
      .off(RoomEvent.ParticipantDisconnected, this.onParticipantDisconnected)
      .off(RoomEvent.DataReceived, this.onDataReceived);
    this.close();
  };

  /** When a new participant joins */
  private onParticipantConnected = (participant: RemoteParticipant) => {
    this.addParticipant(participant.identity);

    // console.log("startWhisper onParticipantConnected");
  };

  /** When a participant leaves */
  private onParticipantDisconnected = (participant: RemoteParticipant) => {
    this.removeParticipant(participant.identity);
  };

  private addParticipant(id: string) {
    console.log("Adding Participant:", id);

    if (!this.participants.has(id)) {
      const participant = new AVWhisperParticipant(id, this.container);
      this.participants.set(id, participant);

      participant.offerSubject.subscribe((offer) =>
        this.onOfferGenerate(id, offer),
      );
      participant.iceCandidateSubject.subscribe((candidate) => {
        console.log(`✅ ICE Candidate detected for ID: ${id}:`, candidate);
        if (!candidate) {
          console.warn("No ICE Candidate received.");
        }
        this.onIceCandadatesGenerate(id, candidate);
      });

      participant.connect();
      setTimeout(() => {
        if (participant.getPeerConnection()) {
          this.peerConnections.set(id, participant.getPeerConnection()!);
          console.log(`✅ Stored PeerConnection for ${id}`);
        } else {
          console.error(`❌ Failed to get PeerConnection for ${id}`);
        }
      }, 1000); // Wait for connection to establish before storing
    }
  }

  private onOfferGenerate = (id: string, offer: RTCSessionDescriptionInit) => {
    console.log("onOfferGenerate Triggered for:", id, "Offer:", offer);
    if (this.receivedWhisperOffers.has(id)) {
      console.warn(`⚠️ Whisper Offer already received for ${id}, skipping.`);
      return;
    }
    if (!offer || typeof offer !== "object" || !offer.sdp || !offer.type) {
      console.error("Invalid SDP Offer structure:", offer);
      return;
    }

    console.log("emitDataMessage whisper-offer");

    this.emitDataMessage(
      "whisper-offer",
      {
        action: WhisperControlActions.Offer,
        offer: JSON.stringify(offer), //  Now ensuring it's a proper RTCSessionDescriptionInit object
      },
      {
        reliable: true,
        destinationIdentities: [id],
      },
    );
  };

  private onIceCandadatesGenerate = (
    id: string,
    candidate: RTCIceCandidateInit,
  ) => {
    if (!candidate) {
      console.warn("❌ No ICE Candidate to send.");
      return;
    }
    console.log(`📡 Sending ICE Candidate to ${id}:`, candidate);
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
    console.log("📩 onDataReceived Triggered - Topic:", topic);

    if (topic === AvRoomDataChannelTopics.WhisperEvents) {
      try {
        const decodedMessage = new TextDecoder().decode(payload);
        const message: DataMessagewhisperInterface<any> =
          JSON.parse(decodedMessage);
        console.log("📥 Received Whisper Data:", message);

        if (!participant) {
          console.error(
            "❌ No participant found for the whisper event.onDataReceived",
          );
          return;
        }
        const senderIdentity = participant.identity;
        console.log(`🔹 Whisper Sender Identity: ${senderIdentity}`);
        if (!this.room.localParticipant) {
          console.error(
            "❌ eventEmitter is not initialized! Cannot send message.",
          );
          return;
        }

        // ✅ Ensure PeerConnection Exists
        let peerConnection = this.peerConnections.get(participant.identity);
        if (!peerConnection) {
          console.warn(
            `⚠️ PeerConnection not found for ${participant.identity}, creating a new one.`,
          );
          peerConnection = new RTCPeerConnection({
            iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
          });

          // ✅ Store the connection
          this.peerConnections.set(participant.identity, peerConnection);

          // ✅ Store ICE candidates that arrive before remoteDescription is set
          this.pendingIceCandidates.set(participant.identity, []);

          // ✅ Handle Remote Track
          peerConnection.ontrack = (event) => {
            console.log("🔊 Remote audio track received:", event.track);

            if (event.track.kind === "audio") {
              let audioElement = document.getElementById(
                `whisper-audio-${participant.identity}`,
              ) as HTMLAudioElement;

              if (!audioElement) {
                audioElement = document.createElement("audio");
                audioElement.id = `whisper-audio-${participant.identity}`;
                document.body.appendChild(audioElement);
              }

              // ✅ Ensure only one audio stream is attached
              const mediaStream = new MediaStream([event.track]);
              audioElement.srcObject = mediaStream;
              audioElement.autoplay = true;
              audioElement.muted = true;

              console.log(
                "🎧 Playing whisper audio from:",
                participant.identity,
              );
            }
          };

          // ✅ Handle ICE Candidate Events
          peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
              console.log("📡 Sending ICE Candidate:", event.candidate);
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
        }

        // ✅ Handle SDP Offer
        if (message.event === "whisper-offer") {
          console.log("📡 Processing Whisper Offer...");

          let { offer } = message.data;

          if (typeof offer === "string") {
            try {
              offer = JSON.parse(offer);
            } catch (error) {
              console.error("❌ Invalid JSON SDP Offer:", offer);
              return;
            }
          }

          if (
            !offer ||
            typeof offer !== "object" ||
            !offer.sdp ||
            !offer.type
          ) {
            console.error("❌ Invalid SDP Offer structure:", offer);
            return;
          }

          try {
            console.log("🔄 Setting Remote Description with SDP Offer:", offer);
            await peerConnection.setRemoteDescription(
              new RTCSessionDescription(offer),
            );
            this.receivedWhisperOffers.add(participant.identity);
            console.log(
              `📌 Marked ${participant.identity} as having received a whisper offer.`,
            );

            console.log("✅ Remote Description Set Successfully");

            // ✅ Process pending ICE candidates after setting remote description
            if (this.pendingIceCandidates.has(participant.identity)) {
              for (const candidate of this.pendingIceCandidates.get(
                participant.identity,
              ) || []) {
                try {
                  await peerConnection.addIceCandidate(
                    new RTCIceCandidate(candidate),
                  );
                  console.log("✅ ICE Candidate added from queue:", candidate);
                } catch (error) {
                  console.error("🚨 Error adding queued ICE Candidate:", error);
                }
              }
              this.pendingIceCandidates.delete(participant.identity); // Clear stored candidates
            }

            console.log("📡 Creating SDP Answer...");
            const answer = await peerConnection.createAnswer();
            await peerConnection.setLocalDescription(answer);
            console.log("✅ Local SDP Answer Set Successfully");

            this.emitDataMessage(
              "whisper-answer",
              {
                action: WhisperControlActions.Answer,
                answer: JSON.stringify(answer),
              },
              { reliable: true, destinationIdentities: [participant.identity] },
            );
          } catch (error) {
            console.error("🚨 Error setting Remote Description:", error, offer);
          }
        }

        // ✅ Handle SDP Answer
        else if (message.event === "whisper-answer") {
          console.log("📡 Processing Whisper Answer...");
          let { answer } = message.data;

          try {
            // ✅ Ensure the answer is correctly parsed
            if (typeof answer === "string") {
              try {
                answer = JSON.parse(answer);
              } catch (error) {
                console.error("❌ Invalid JSON SDP Answer:", answer);
                return;
              }
            }

            // ✅ Validate SDP structure before applying
            if (
              !answer ||
              typeof answer !== "object" ||
              !answer.sdp ||
              !answer.type
            ) {
              console.error("❌ Invalid SDP Answer structure:", answer);
              return;
            }

            // ✅ Only set Remote SDP if not already stable
            if (peerConnection.signalingState !== "stable") {
              await peerConnection.setRemoteDescription(
                new RTCSessionDescription(answer),
              );
              console.log("✅ Remote SDP Answer Set Successfully.");
            } else {
              console.warn(
                "🚨 Ignoring duplicate setRemoteDescription call: Connection is already stable.",
              );
            }

            // ✅ Apply stored ICE candidates after setting remote description
            if (this.pendingIceCandidates.has(participant.identity)) {
              for (const candidate of this.pendingIceCandidates.get(
                participant.identity,
              ) || []) {
                try {
                  await peerConnection.addIceCandidate(
                    new RTCIceCandidate(candidate),
                  );
                  console.log("✅ ICE Candidate added from queue:", candidate);
                } catch (error) {
                  console.error("🚨 Error adding queued ICE Candidate:", error);
                }
              }
              this.pendingIceCandidates.delete(participant.identity); // ✅ Clear stored candidates
            }
          } catch (error) {
            console.error("🚨 Error setting remote answer:", error);
          }
        }

        // ✅ Handle ICE Candidates
        else if (message.event === "whisper-ice") {
          const { candidate } = message.data;
          console.log("📥 Received ICE Candidate:", candidate);

          if (!candidate) {
            console.warn("❌ No ICE Candidate received.");
            return;
          }

          if (peerConnection.remoteDescription) {
            try {
              await peerConnection.addIceCandidate(
                new RTCIceCandidate(candidate),
              );
              console.log("✅ ICE Candidate added successfully.");
            } catch (error) {
              console.error("🚨 Error adding ICE Candidate:", error);
            }
          } else {
            console.warn(
              "⚠️ Storing ICE Candidate because remoteDescription is not set yet:",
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

          // ✅ Ensure PeerConnection exists for the sender
          let whisperPeerConnection = this.peerConnections.get(senderIdentity);

          if (!whisperPeerConnection) {
            console.error(
              `❌ No existing peer connection for whisper sender: ${senderIdentity}`,
            );
            return;
          }

          console.log(`✅ Found PeerConnection for sender: ${senderIdentity}`);

          // ✅ Start listening for audio from the whisper sender working ayes
          this.startWhisperreciver(senderIdentity);
        }

        // ✅ Handle Whisper Stop
        else if (message.event === "whisper-stop") {
          console.log(`🔇 Whisper Stop received`);
          this.stopWhisperreciver();
        }

        // ✅ Handle Whisper Message
        else if (message.event === "whisper-message") {
          console.log("📩 Whisper Message Received:", message.data.text);
        }

        // ✅ Emit event to eventEmitter
        if (this.eventEmitter) {
          this.eventEmitter.emit(message.event, {
            payload: message.data,
            participant,
            kind,
            topic,
          });
        }
      } catch (error) {
        console.error("🚨 Error decoding eventEmitter message:", error);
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
    for (const remoteParticipantIdentity of this.participants.keys()) {
      this.removeParticipant(remoteParticipantIdentity);
    }
  }
}
