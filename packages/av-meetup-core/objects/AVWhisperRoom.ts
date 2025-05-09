import {
  RemoteParticipant,
  Room,
  SendTextOptions,
  TextStreamReader,
} from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";
import { AVWhisperParticipant } from "./AVWhisperParticipant";
import {
  AvRoomDataChannelTopics,
  DataMessageWhisperInterface,
  MeetupActions,
  MeetupDataChannelWhisperEvents,
  WhisperAnswerEvent, WhisperHangedEvent,
  WhisperIceCandidateEvent,
  WhisperMessageEvent,
  WhisperOfferEvent,
  WhisperStartEvent, WhisperStopEvent,
} from "@av-meetup-react/types";
import { RefObject } from "react";

export class AVWhisperRoom {
  private participants: Map<string, AVWhisperParticipant> = new Map();
  constructor(
    private readonly room: Room,
    private readonly container: RefObject<HTMLDivElement>,
    private actions: MeetupActions,
  ) {
    console.log("AVWhisperRoom Initialized",  this.room.state,this.room,);
    this.room.registerTextStreamHandler(AvRoomDataChannelTopics.WhisperEvents, this.onData)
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
    await this.emitData(
      "whisper-start",
      { participantId: id },
      { destinationIdentities: [id] },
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
    return this.emitData(
      "whisper-stop",
      { participantId: id },
      { destinationIdentities: [id] },
    );
  }

  startWhisperReceiver(id: string) {
    console.log("Starting Whisper Receiver for:", id);
    //
    // this.actions.disableMicrophone(); // Mute self
    // console.log("Microphone disabled for whisper.");

    const getPeerConnection = (
      identity: string,
    ):
      | { participant: AVWhisperParticipant; peerConnection: RTCPeerConnection }
      | undefined => {
      const participant = this.participants.get(identity);

      if (!participant) {
        console.error(`No participant found with ID: ${identity}`);
        return;
      }

      const peerConnection = participant.getPeerConnection();

      if (!peerConnection) {
        console.error(
          `No peer connection found for whisper target: ${identity}`,
        );
        return;
      }

      return { participant, peerConnection };
    };

    const result = getPeerConnection(id);

    if (!result) {
      return;
    }

    const { participant, peerConnection } = result;

    console.log(
      "Using existing PeerConnection for whisper target:",
      peerConnection,
    );

    // Ensure participant is unmuted
    participant.unmute();

    console.log("Remote audio track setup completed.");
  }

  stopWhisperReceiver(id: string) {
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
  }

  // When a new participant joins
   onParticipantConnected = async (participant: RemoteParticipant) => {
    console.log(" New Participant Connected:", participant.identity);
    await this.addParticipant(participant.identity);
  };

  // When a participant leaves
   onParticipantDisconnected = (participant: RemoteParticipant) => {
    this.removeParticipant(participant.identity);
  };

  private async addParticipant(id: string) {
    console.log("Adding RemoteParticipant:", id);
    console.log("Adding LocalParticipant:", this.room.localParticipant?.identity);

    if (!this.participants.has(id)) {
      const participant = new AVWhisperParticipant(id, this.container);
      this.participants.set(id, participant);
      await participant.connect();

      const offer = await participant.createOffer();
      console.log("createOffer ==> " , offer)
      if(offer){
        await this.emitData("whisper-offer", {
          offer: offer,
          participantId: this.room.localParticipant?.identity,
        }, {
          destinationIdentities: [id],
        })
      }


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

      setTimeout(() => {
        const peerConnection = participant.getPeerConnection();
        if (peerConnection) {
          console.log(`Stored PeerConnection for ${id}`);
        } else {
          console.error(`Failed to get PeerConnection for ${id}`);
        }
      }, 1000); // Wait for the connection to establish before storing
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

  private onIceCandidatesGenerate = (
    id: string,
    candidate: RTCIceCandidateInit,
  ) => {
    if (!candidate) {
      console.warn(" No ICE Candidate to send.");
      return;
    }
    console.log(` Sending ICE Candidate to ${id}:`, candidate);
    return this.emitData(
      "whisper-ice",
      { candidate },
      { destinationIdentities: [id] },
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

  onDataReceived = async (
    payload: Uint8Array,
    participant?: RemoteParticipant,
    kind?: DataPacket_Kind,
    topic?: string,
  ) => {
    console.log(" onDataReceived Triggered - Topic:", topic);

    if (topic === AvRoomDataChannelTopics.WhisperEvents) {
      try {
        const decodedMessage = new TextDecoder().decode(payload);
        const message: DataMessageWhisperInterface = JSON.parse(decodedMessage);
        console.log(" Received Whisper Data:", message, kind);

        if (!participant) {
          console.error(
            " No participant found for the whisper event.onDataReceived"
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
          console.log(
            `Creating new AVWhisperParticipant for ${participant.identity}`,
          );
          whisperParticipant = new AVWhisperParticipant(
            participant.identity,
            this.container,
          );
          this.participants.set(participant.identity, whisperParticipant);

          const peerConnection = whisperParticipant.getPeerConnection();

          if (!peerConnection) {
            console.error(
              "Failed to create/get PeerConnection from whisperParticipant.",
            );
            return;
          }

          // ICE candidate storage if needed before setting remote description

          // Set up the offer handler once
          const offer = await whisperParticipant!.createOffer({offerToReceiveAudio: true, offerToReceiveVideo: false});

          console.log(`[📤 Offer] Creating and sending offer to ${whisperParticipant?.identity}`);

          if(offer){
            await this.emitData(
              "whisper-offer",
              {
                offer: offer,
                participantId: whisperParticipant!.identity,
              },
              {
                destinationIdentities: [whisperParticipant!.identity],
              }
            );
          }


          // Track handling
          peerConnection.ontrack = (event: RTCTrackEvent) => {
            console.log("Remote track received:", event.track);

            if (event.track.kind === "audio") {
              const identity = participant.identity || event.track.id;
              let audioElement = document.getElementById(
                `whisper-audio-${identity}`,
              ) as HTMLAudioElement;

              if (!audioElement) {
                audioElement = document.createElement("audio");
                audioElement.id = `whisper-audio-${identity}`;
                audioElement.autoplay = true;
                audioElement.muted = false;
                audioElement.setAttribute("true", "playsInline");
                document.body.appendChild(audioElement);
              }

            }
          };

          // ICE candidate handler
          peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
              console.log("Sending ICE Candidate:", event.candidate);
              this.emitData(
                "whisper-ice",
                {
                  candidate: event.candidate,
                },
                {
                  destinationIdentities: [participant.identity],
                },
              );
            }
          };
        } else {
          console.log(
            `AVWhisperParticipant already exists for ${participant.identity}`,
          );
        }

        //  Handle SDP Offer
        if (message.event === "whisper-offer") {
          console.log(" Processing Whisper Offer...");
          this.handleWhisperOffer(message.data, participant);

        } else if (message.event === "whisper-answer") {
          console.log(" Processing Whisper Answer...");
          const { answer } = message.data;
          console.log(`[📥 Answer] Received SDP answer from ${participant.identity}:`, answer);

          const whisperParticipant = this.participants.get(
            participant.identity,
          );
          if (!whisperParticipant) {
            console.error(
              " WhisperParticipant not found for:",
              participant.identity,
            );
            return;
          }

          try {
            await whisperParticipant.addAnswer(answer);
          } catch (err) {
            console.error(
              " Error while applying whisper answer via addAnswer:",
              err,
            );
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
          await whisperParticipant.addIceCandidate(candidate)
        } else if (message.event === "whisper-start") {
          console.log(
            `🎤 Whisper Start received for ${message.data.participantId}`,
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
          this.stopWhisperReceiver(senderIdentity);
        }

        //  Handle Whisper Message
        else if (message.event === "whisper-message") {
          this.handleWhisperMessage(message.data);
        }

        //  Emit event to eventEmitter
        // if (this.eventEmitter) {
        //   this.eventEmitter.emit(message.event, {
        //     payload: message.data,
        //     participant,
        //     kind,
        //     topic,
        //   });
        // }
      } catch (error) {
        console.error(" Error decoding eventEmitter message:", error);
      }
    }
  };

  private async handleWhisperOffer(
    data: WhisperOfferEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Offer Received:", data, participant);

    let { offer } = data;
    const identity = participant?.identity;

    if (
      !identity ||
      !offer ||
      typeof offer !== "object" ||
      !offer.sdp ||
      !offer.type
    ) {
      console.error(" Invalid SDP Offer structure:", offer);
      return;
    }
    const whisperParticipant = this.participants.get(identity);
    if(!whisperParticipant){
      return
    }

    await whisperParticipant.addOffer(offer)
    const answer = await whisperParticipant.createAnswer()

    if(answer){
      this.emitData("whisper-answer", {answer, participantId: this.room.localParticipant.identity}, {destinationIdentities:[identity]})
    }
    try {
      console.log(" Setting Remote Description with SDP Offer:", offer);
      const peerConnection = whisperParticipant.getPeerConnection();
      console.log(`[📥 Offer] Received SDP offer from ${identity}:`, offer);

      await peerConnection?.setRemoteDescription(
        new RTCSessionDescription(offer),
      );
      console.log(
        ` Marked ${participant.identity} as having received a whisper offer.`,
      );

      console.log(" Remote Description Set Successfully");

    } catch (error) {
      console.error(" Error setting Remote Description:", error, offer);
    }
  }

  private handleWhisperAnswer(
    data: WhisperAnswerEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Answer Received:", data, participant);
  }

  private handleWhisperCandidate(
    data: WhisperIceCandidateEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Candidate Received:", data, participant);
  }

  private handleWhisperMessage(
    data: WhisperMessageEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Message Received:", data, participant);
  }

  private handleWhisperStart(
    data: WhisperStartEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Start Received:", data, participant);
  }

  private handleWhisperStop(
    data: WhisperStopEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Stop Received:", data);
    if (participant?.identity) {
      this.stopWhisperReceiver(participant?.identity);
    }
  }

  private handleWhisperHang(
    data: WhisperHangedEvent,
    participant?: RemoteParticipant,
  ) {
    console.log(" Whisper Message Received:", data, participant);
  }
  //
  // /** Send WebRTC Signaling Data */
  // async emitDataMessage<EventType extends keyof MeetupDataChannelWhisperEvents>(
  //   event: EventType,
  //   data: MeetupDataChannelWhisperEvents[EventType],
  //   options: DataPublishOptions = {
  //     reliable: true,
  //     topic: AvRoomDataChannelTopics.WhisperEvents,
  //   },
  // ) {
  //   console.log(" emitDataMessage Triggered:", event, data, options);
  //   if (!this.room || this.room.state !== "connected") {
  //     console.error(
  //       "Cannot send eventEmitter message: Room is not connected.",
  //       this.room,
  //       this.room.state,
  //     );
  //     return;
  //   }
  //   const message = JSON.stringify({ event, data });
  //   options.topic = AvRoomDataChannelTopics.WhisperEvents;
  //   if (this.room) {
  //     const { localParticipant } = this.room;
  //     const dataMessage =           new TextEncoder().encode(message);
  //       try {
  //       await localParticipant.publishData(
  //         dataMessage,
  //         options,
  //       );
  //     } catch (error) {
  //       console.error("Error sending eventEmitter message:", error);
  //     }
  //   }
  // }

  async emitData<EventType extends keyof MeetupDataChannelWhisperEvents>(
    event: EventType,
    data: MeetupDataChannelWhisperEvents[EventType],
    options: SendTextOptions = {
      topic: AvRoomDataChannelTopics.WhisperEvents,
    },
  ){
    const sendTextOptions = options ?? {}
    sendTextOptions.topic = AvRoomDataChannelTopics.WhisperEvents;
    const message = JSON.stringify({ event, data });

    await this.room.localParticipant.sendText(message, sendTextOptions)
  }

   onData = async ( reader: TextStreamReader, participantInfo: { identity: string },)=> {
    const info = reader.info
     console.log(" onData Triggered:", participantInfo, info);
    const text:string = await reader.readAll()
     console.log(" onData Triggered Text:", text);
     const message: DataMessageWhisperInterface = JSON.parse(text);
     console.log(" onData Triggered JSON:", message);

     if(message.event === "whisper-offer"){
       console.log(" onData Triggered Offer:", message.data);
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
