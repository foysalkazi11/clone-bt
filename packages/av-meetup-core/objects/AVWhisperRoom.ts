import {
  RemoteParticipant,
  Room,
  SendTextOptions,
  TextStreamReader,
} from "livekit-client";
import { AVWhisperParticipant } from "./AVWhisperParticipant";
import {
  MeetupActions,
  MeetupTextStreamEvents,
  WhisperAcceptedEvent,
  WhisperAnswerEvent,
  WhisperHangedEvent,
  WhisperIceCandidateEvent,
  WhisperMessageEvent,
  WhisperOfferEvent,
  WhisperRejectedEvent,
} from "@av-meetup-react/types";
import { RefObject } from "react";
import {
  MeetupEventsOTextStream,
  MeetupTextStreamTopics,
} from "@av-meetup-react/types/meetup-text-stream.types";
import {
  MeetupTextStreamWhisperEvents,
  TextStreamWhisperInterface,
} from "@av-meetup-react/types/meetup-text-streams-whisper";
import { RxTypedEmitter } from "@av-meetup-core/utility";

export class AVWhisperRoom {
  private participants: Map<string, AVWhisperParticipant> = new Map();
  readonly emitter = new RxTypedEmitter<
    MeetupEventsOTextStream<
      MeetupTextStreamEvents,
      MeetupTextStreamTopics.WhisperEvents
    >
  >();
  constructor(
    private readonly room: Room,
    private readonly container: RefObject<HTMLDivElement>,
    private actions: MeetupActions,
  ) {
    console.log("AVWhisperRoom Initialized", this.room.state, this.room);
    this.room.registerTextStreamHandler(
      MeetupTextStreamTopics.WhisperEvents,
      this.onData,
    );
    console.log("Registered TextStreamHandler for WhisperEvents");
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
      "accepted",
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
      "hanged",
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
    console.log(
      "Adding LocalParticipant:",
      this.room.localParticipant?.identity,
    );

    if (!this.participants.has(id)) {
      const participant = new AVWhisperParticipant(id, this.container);
      this.participants.set(id, participant);
      await participant.connect();

      const offer = await participant.createOffer();
      console.log("createOffer ==> ", offer);
      if (offer) {
        await this.emitData(
          "offer",
          {
            offer: offer,
          },
          {
            destinationIdentities: [id],
          },
        );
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
      "candidate",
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

  // onDataReceived = async (
  //   payload: Uint8Array,
  //   participant?: RemoteParticipant,
  //   kind?: DataPacket_Kind,
  //   topic?: string,
  // ) => {
  //   console.log(" onDataReceived Triggered - Topic:", topic);
  //
  //   if (topic === AvRoomDataChannelTopics.WhisperEvents) {
  //     try {
  //       const decodedMessage = new TextDecoder().decode(payload);
  //       const message: DataMessageWhisperInterface = JSON.parse(decodedMessage);
  //       console.log(" Received Whisper Data:", message, kind);
  //
  //       if (!participant) {
  //         console.error(
  //           " No participant found for the whisper event.onDataReceived"
  //         );
  //         return;
  //       }
  //       const senderIdentity = participant.identity;
  //       console.log(`🔹 Whisper Sender Identity: ${senderIdentity}`);
  //       if (!this.room.localParticipant) {
  //         console.error(
  //           " eventEmitter is not initialized! Cannot send message.",
  //         );
  //         return;
  //       }
  //
  //       //  Ensure PeerConnection Exists
  //       let whisperParticipant = this.participants.get(participant.identity);
  //       if (!whisperParticipant) {
  //         console.log(
  //           `Creating new AVWhisperParticipant for ${participant.identity}`,
  //         );
  //         whisperParticipant = new AVWhisperParticipant(
  //           participant.identity,
  //           this.container,
  //         );
  //         this.participants.set(participant.identity, whisperParticipant);
  //
  //         const peerConnection = whisperParticipant.getPeerConnection();
  //
  //         if (!peerConnection) {
  //           console.error(
  //             "Failed to create/get PeerConnection from whisperParticipant.",
  //           );
  //           return;
  //         }
  //
  //         // ICE candidate storage if needed before setting remote description
  //
  //         // Set up the offer handler once
  //         const offer = await whisperParticipant!.createOffer({offerToReceiveAudio: true, offerToReceiveVideo: false});
  //
  //         console.log(`[📤 Offer] Creating and sending offer to ${whisperParticipant?.identity}`);
  //
  //         if(offer){
  //           await this.emitData(
  //             "whisper-offer",
  //             {
  //               offer: offer,
  //               participantId: whisperParticipant!.identity,
  //             },
  //             {
  //               destinationIdentities: [whisperParticipant!.identity],
  //             }
  //           );
  //         }
  //
  //
  //         // Track handling
  //         peerConnection.ontrack = (event: RTCTrackEvent) => {
  //           console.log("Remote track received:", event.track);
  //
  //           if (event.track.kind === "audio") {
  //             const identity = participant.identity || event.track.id;
  //             let audioElement = document.getElementById(
  //               `whisper-audio-${identity}`,
  //             ) as HTMLAudioElement;
  //
  //             if (!audioElement) {
  //               audioElement = document.createElement("audio");
  //               audioElement.id = `whisper-audio-${identity}`;
  //               audioElement.autoplay = true;
  //               audioElement.muted = false;
  //               audioElement.setAttribute("true", "playsInline");
  //               document.body.appendChild(audioElement);
  //             }
  //
  //           }
  //         };
  //
  //         // ICE candidate handler
  //         peerConnection.onicecandidate = (event) => {
  //           if (event.candidate) {
  //             console.log("Sending ICE Candidate:", event.candidate);
  //             this.emitData(
  //               "whisper-ice",
  //               {
  //                 candidate: event.candidate,
  //               },
  //               {
  //                 destinationIdentities: [participant.identity],
  //               },
  //             );
  //           }
  //         };
  //       } else {
  //         console.log(
  //           `AVWhisperParticipant already exists for ${participant.identity}`,
  //         );
  //       }
  //
  //       //  Handle SDP Offer
  //       if (message.event === "whisper-offer") {
  //         console.log(" Processing Whisper Offer...");
  //         this.handleWhisperOffer(message.data, participant);
  //
  //       } else if (message.event === "whisper-answer") {
  //         console.log(" Processing Whisper Answer...");
  //         const { answer } = message.data;
  //         console.log(`[📥 Answer] Received SDP answer from ${participant.identity}:`, answer);
  //
  //         const whisperParticipant = this.participants.get(
  //           participant.identity,
  //         );
  //         if (!whisperParticipant) {
  //           console.error(
  //             " WhisperParticipant not found for:",
  //             participant.identity,
  //           );
  //           return;
  //         }
  //
  //         try {
  //           await whisperParticipant.addAnswer(answer);
  //         } catch (err) {
  //           console.error(
  //             " Error while applying whisper answer via addAnswer:",
  //             err,
  //           );
  //         }
  //       }
  //
  //       //  Handle ICE Candidates
  //       else if (message.event === "whisper-ice") {
  //         const { candidate } = message.data;
  //         console.log(" Received ICE Candidate:", candidate);
  //
  //         if (!candidate) {
  //           console.warn(" No ICE Candidate received.");
  //           return;
  //         }
  //         await whisperParticipant.addIceCandidate(candidate)
  //       } else if (message.event === "whisper-start") {
  //         console.log(
  //           `🎤 Whisper Start received for ${message.data.participantId}`,
  //           senderIdentity,
  //         );
  //
  //         //  Ensure PeerConnection exists for the sender
  //         const whisperPeerConnection = whisperParticipant.getPeerConnection();
  //
  //         if (!whisperPeerConnection) {
  //           console.error(
  //             ` No existing peer connection for whisper sender: ${senderIdentity}`,
  //           );
  //           return;
  //         }
  //
  //         console.log(` Found PeerConnection for sender: ${senderIdentity}`);
  //
  //         //  Start listening for audio from the whisper sender working ayes
  //         this.startWhisperReceiver(senderIdentity);
  //       }
  //
  //       //  Handle Whisper Stop
  //       else if (message.event === "whisper-stop") {
  //         console.log(` Whisper Stop received`);
  //         this.stopWhisperReceiver(senderIdentity);
  //       }
  //
  //       //  Handle Whisper Message
  //       else if (message.event === "whisper-message") {
  //         this.handleWhisperMessage(message.data);
  //       }
  //
  //       //  Emit event to eventEmitter
  //       // if (this.eventEmitter) {
  //       //   this.eventEmitter.emit(message.event, {
  //       //     payload: message.data,
  //       //     participant,
  //       //     kind,
  //       //     topic,
  //       //   });
  //       // }
  //     } catch (error) {
  //       console.error(" Error decoding eventEmitter message:", error);
  //     }
  //   }
  // };

  private async handleWhisperOffer(
    data: WhisperOfferEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Offer Received:", data, participantInfo);

    let { offer } = data;
    const identity = participantInfo?.identity;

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
    if (!whisperParticipant) {
      return;
    }

    await whisperParticipant.addOffer(offer);
    const answer = await whisperParticipant.createAnswer();

    if (answer) {
      this.emitData(
        "answer",
        { answer },
        { destinationIdentities: [identity] },
      );
    }
    try {
      console.log(" Setting Remote Description with SDP Offer:", offer);
      const peerConnection = whisperParticipant.getPeerConnection();
      console.log(`[📥 Offer] Received SDP offer from ${identity}:`, offer);

      await peerConnection?.setRemoteDescription(
        new RTCSessionDescription(offer),
      );
      console.log(
        ` Marked ${participantInfo.identity} as having received a whisper offer.`,
      );

      console.log(" Remote Description Set Successfully");
    } catch (error) {
      console.error(" Error setting Remote Description:", error, offer);
    }
  }

  private async handleWhisperAnswer(
    data: WhisperAnswerEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Answer Received:", data, participantInfo);

    const { answer } = data;
    const identity = participantInfo?.identity;

    if (
      !identity ||
      !answer ||
      typeof answer !== "object" ||
      !answer.sdp ||
      !answer.type
    ) {
      console.error(" Invalid SDP Answer structure:", answer);
      return;
    }

    const whisperParticipant = this.participants.get(identity);
    if (!whisperParticipant) return;

    try {
      const peerConnection = whisperParticipant.getPeerConnection();
      await peerConnection?.setRemoteDescription(
        new RTCSessionDescription(answer),
      );
      console.log(`[📥 Answer] Set remote description from ${identity}`);
    } catch (error) {
      console.error(" Error setting remote description from answer:", error);
    }
  }

  private handleWhisperCandidate(
    data: WhisperIceCandidateEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Candidate Received:", data, participantInfo);
  }

  private handleWhisperMessage(
    data: WhisperMessageEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Message Received:", data, participantInfo);
  }

  private handleWhisperHanged(
    data: WhisperHangedEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Message Received:", data, participantInfo);
    if (participantInfo?.identity) {
      this.stopWhisperReceiver(participantInfo?.identity);
    }
  }

  private handleWhisperAccepted(
    data: WhisperAcceptedEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Message Received:", data, participantInfo);
    if (participantInfo?.identity) {
      this.startWhisperReceiver(participantInfo?.identity);
    }
  }

  private handleWhisperRejected(
    data: WhisperRejectedEvent,
    participantInfo: { identity: string },
  ) {
    console.log(" Whisper Message Received:", data, participantInfo);
    if (participantInfo?.identity) {
      this.stopWhisperReceiver(participantInfo?.identity);
    }
  }

  async emitData<EventType extends keyof MeetupTextStreamWhisperEvents>(
    event: EventType,
    data: MeetupTextStreamWhisperEvents[EventType],
    options: SendTextOptions = {
      topic: MeetupTextStreamTopics.WhisperEvents,
    },
  ) {
    const sendTextOptions = options ?? {};
    sendTextOptions.topic = MeetupTextStreamTopics.WhisperEvents;
    sendTextOptions.onProgress = (progress) => {
      console.log("emitData progress", progress);
    };
    console.log("Options: ", sendTextOptions);
    const message = JSON.stringify({ event, data });

    console.log("emitDataMessage", message, sendTextOptions);

    const info = await this.room.localParticipant.sendText(
      message,
      sendTextOptions,
    );
    console.log("emitDataMessage info", info);
  }

  private onData = async (
    reader: TextStreamReader,
    participantInfo: { identity: string },
  ) => {
    const info = reader.info;
    console.log(" onData Triggered:", participantInfo, info);
    const text: string = await reader.readAll();
    console.log(" onData Triggered Text:", text);
    const message: TextStreamWhisperInterface = JSON.parse(text);
    console.log(" onData Triggered JSON:", message);

    this.emitter.emit(message.event, {
      payload: message.data,
      identity: participantInfo.identity,
    } as MeetupEventsOTextStream<
      MeetupTextStreamEvents,
      MeetupTextStreamTopics.WhisperEvents
    >[typeof message.event]);

    switch (message.event) {
      case "offer":
        await this.handleWhisperOffer(message.data, participantInfo);
        break;
      case "answer":
        this.handleWhisperAnswer(message.data, participantInfo);
        break;
      case "candidate":
        this.handleWhisperCandidate(message.data, participantInfo);
        break;
      case "hanged":
        this.handleWhisperHanged(message.data, participantInfo);
        break;
      case "accepted":
        this.handleWhisperAccepted(message.data, participantInfo);
        break;
      case "rejected":
        this.handleWhisperRejected(message.data, participantInfo);
        break;
    }
  };

  /** Close and cleanup */
  public close() {
    const participantIds = Array.from(this.participants.keys());

    for (const id of participantIds) {
      this.removeParticipant(id);
      ``;
    }
  }
}
