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
  private dataChannel = new RxTypedEmitter<MeetupDataChannelwhisperEvents>();
  //private actions = useMeetupActions();
  private currentWhisperTarget: string | null = null; // ✅ Track active whisper target
  private peerConnections: Map<string, RTCPeerConnection> = new Map();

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

  /** Start Whisper: Mute Self, Disable Target's Audio Tracks, Unsubscribe Others */
  // startWhisper(id: string) {
  //   console.log(
  //     "🔊 Starting Whisper with:",
  //     id,
  //     "participants",
  //     this.participants,
  //   );
  //   const selfId = this.room.localParticipant.identity;
  //   console.log("🆔startWhisper Self Participant ID:", selfId);

  //   // ✅ Stop previous whisper if it's active
  //   if (this.currentWhisperTarget && this.currentWhisperTarget !== id) {
  //     console.log(
  //       `🛑 Stopping previous whisper with: ${this.currentWhisperTarget}`,
  //     );
  //     this.stopWhisper(this.currentWhisperTarget); // ✅ Stop the previous whisper
  //   }

  //   this.actions.disableMicrophone(); // ✅ Mute self

  //   // ✅ Unsubscribe from all except the new whisper target
  //   for (const participant of this.room.remoteParticipants.values()) {
  //     for (const publication of participant.audioTrackPublications.values()) {
  //       publication.setSubscribed(false);
  //       console.log(
  //         `🎙 ${participant.identity === id ? "Subscribed" : "Unsubscribed"} from ${participant.identity}`,
  //       );
  //     }
  //   }

  //   // ✅ Set the new active whisper target
  //   this.currentWhisperTarget = id;

  //   // ✅ Emit Whisper Start Signal ONLY for the target participant
  //   this.emitDataMessage(
  //     "whisper-start",
  //     { action: WhisperControlActions.Start, targetId: id },
  //     { reliable: true, destinationIdentities: [id] },
  //   );
  // }

  // async startWhisper(participantSid: string) {
  //   console.log("🔊 Starting Whisper with SID:", participantSid);

  //   this.actions.enableMicrophone(); // ✅ Unmute self

  //   // ✅ Find participant using `sid`
  //   const participant = Array.from(this.room.remoteParticipants.values()).find(
  //     (p) => p.sid === participantSid,
  //   );

  //   if (!participant) {
  //     console.error(
  //       `❌ No participant found with SID: ${participantSid}`,
  //       Array.from(this.room.remoteParticipants.values()),
  //     );
  //     return;
  //   }

  //   console.log("✅ Found Participant Identity:", participant.identity);

  //   // ✅ Use `participant.identity` to get the existing peer connection
  //   let peerConnection = this.peerConnections.get(participant.identity);
  //   if (!peerConnection) {
  //     console.error(
  //       `❌ No existing peer connection for ${participant.identity}`,
  //     );
  //     return;
  //   }

  //   try {
  //     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  //     const audioTrack = stream.getAudioTracks()[0];

  //     if (!audioTrack) {
  //       console.error("❌ No audio track found!");
  //       return;
  //     }

  //     const senders = peerConnection.getSenders();
  //     const audioSender = senders.find((s) => s.track?.kind === "audio");

  //     if (audioSender) {
  //       console.log("🔄 Replacing existing audio track...");
  //       await audioSender.replaceTrack(audioTrack);
  //     } else {
  //       console.log("🎤 Adding new audio track to WebRTC connection...");
  //       peerConnection.addTrack(audioTrack, stream);
  //     }

  //     console.log("✅ Audio track added successfully:", audioTrack);
  //   } catch (error) {
  //     console.error("🚨 Error getting user audio:", error);
  //     return;
  //   }

  //   this.currentWhisperTarget = participant.identity;

  //   // ✅ Send Whisper Start Signal using `identity`
  //   console.log("📡 Sending whisper-start signal to:", participant.identity);
  //   this.emitDataMessage(
  //     "whisper-start",
  //     { action: WhisperControlActions.Start, targetId: participant.identity },
  //     { reliable: true, destinationIdentities: [participant.identity] },
  //   );
  // }
  async startWhisper(id: string) {
    console.log("🔊 Starting Whisper with:", id);
    const selfId = this.room.localParticipant.identity;
    console.log("🆔 Self Participant ID:", selfId);

    // ✅ Stop previous whisper if it's active
    if (this.currentWhisperTarget && this.currentWhisperTarget !== id) {
      console.log(
        `🛑 Stopping previous whisper with: ${this.currentWhisperTarget}`,
      );
      this.stopWhisper(this.currentWhisperTarget);
    }

    this.actions.disableMicrophone(); // ✅ Mute self

    // ✅ Retrieve or create a new PeerConnection
    let peerConnection = this.peerConnections.get(id);
    if (!peerConnection) {
      console.log(`🔧 Creating new PeerConnection for whisper target: ${id}`);
      peerConnection = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      });
    } else {
      console.log(`🔄 Using existing PeerConnection for whisper target: ${id}`);
    }

    try {
      // ✅ Request Audio Stream from User
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioTrack = stream.getAudioTracks()[0];

      if (!audioTrack) {
        console.error("❌ No audio track found!");
        return;
      }

      // ✅ Ensure we replace an existing track instead of duplicating
      const senders = peerConnection.getSenders();
      let audioSender = senders.find((s) => s.track?.kind === "audio");

      if (audioSender) {
        console.log("🔄 Replacing existing audio track...");
        await audioSender.replaceTrack(audioTrack);
      } else {
        console.log("🎤 Adding new audio track to WebRTC connection...");
        peerConnection.addTrack(audioTrack, stream);
      }

      console.log("✅ Audio track added successfully:", audioTrack);
    } catch (error) {
      console.error("🚨 Error in startWhisper:", error);
      return;
    }

    // ✅ Store the new whisper target
    this.currentWhisperTarget = id;

    // ✅ Emit Whisper Start Signal
    console.log("📡 Sending whisper-start signal to:", id);
    this.emitDataMessage(
      "whisper-start",
      { action: WhisperControlActions.Start, targetId: id },
      { reliable: true, destinationIdentities: [id] },
    );
  }

  stopWhisper(id: string) {
    console.log("🛑 Stopping Whisper with:", id);

    if (this.currentWhisperTarget !== id) {
      console.log(
        `🚫 Not stopping whisper. Active whisper is with ${this.currentWhisperTarget}`,
      );
      return; // ✅ Only stop if it's the active whisper
    }

    this.actions.enableMicrophone(); // ✅ Unmute self

    // ✅ Resubscribe only to the whisper target
    for (const participant of this.room.remoteParticipants.values()) {
      if (participant.identity === id) {
        for (const publication of participant.audioTrackPublications.values()) {
          publication.setSubscribed(true);
          console.log(`✅ Resubscribed to ${participant.identity}`);
        }
      }
    }

    // ✅ Clear active whisper target
    this.currentWhisperTarget = null;

    // ✅ Emit Whisper Stop Signal only to the target participant
    this.emitDataMessage(
      "whisper-stop",
      { action: WhisperControlActions.Stop },
      { reliable: true, destinationIdentities: [id] },
    );
  }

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

    console.log("🔄 Using existing PeerConnection for whisper target:", id);

    // ✅ Listen for track events
    peerConnection.ontrack = (event) => {
      console.log("🔊 Remote audio track received:", event.track);

      if (event.track.kind === "audio") {
        console.log("📢 Received audio track details", event.track);

        let audioElement = document.getElementById(
          `whisper-audio-${id}`,
        ) as HTMLAudioElement;

        if (!audioElement) {
          audioElement = document.createElement("audio");
          audioElement.id = `whisper-audio-${id}`;
          document.body.appendChild(audioElement);
        }

        if (event.streams.length > 0) {
          console.log(`🔗 Attaching received audio stream from ${id}`);
          audioElement.srcObject = event.streams[0];
        } else {
          console.warn("⚠️ No streams found in event.");
        }

        audioElement.autoplay = true;
        audioElement.muted = false;

        console.log("🎧 Playing whisper audio from:", id);
      } else {
        console.warn("⚠️ Received non-audio track:", event.track.kind);
      }

      // Debug ICE connection state
      console.log(
        "🔄 ICE Connection State:",
        peerConnection.iceConnectionState,
      );
    };

    console.log("🔊 Remote audio track setup completed.");
    this.currentWhisperTarget = id;
  }

  /** Helper Function to Attach Audio Tracks */
  private attachAudioTrack(
    id: string,
    track: MediaStreamTrack,
    stream: MediaStream,
  ) {
    console.log(`🔊 Attaching audio track for ${id}`);

    let audioElement = document.getElementById(
      `whisper-audio-${id}`,
    ) as HTMLAudioElement;
    if (!audioElement) {
      audioElement = document.createElement("audio");
      audioElement.id = `whisper-audio-${id}`;
      document.body.appendChild(audioElement);
    }

    // ✅ Attach the received stream to the audio element
    audioElement.srcObject = stream;
    audioElement.autoplay = true;
    audioElement.muted = false;

    console.log(`🎧 Audio track attached and playing for ${id}`);
  }

  // startWhisperreciver(participantId: string) {
  //   console.log(
  //     `🔊 Starting Whisper Receiver for Participant ID: ${participantId}`,
  //   );

  //   // ✅ Find participant by sid
  //   // const participant = Array.from(this.room.remoteParticipants.values()).find(
  //   //   (p) => p.sid === participantId,
  //   // );

  //   // if (!participant) {
  //   {
  //     const whisperParticipant = this.participants.get(participantId);
  //     if (!whisperParticipant) {
  //       console.log(
  //         `❌ No WhisperParticipant found for: ${participantId}`,
  //         this.participants,
  //       );
  //       //return;
  //     }

  //     console.log(
  //       `❌ No participant found with ID: ${participantId}`,
  //       Array.from(this.room.remoteParticipants.values()),
  //     );
  //     return;
  //   }

  //   // ✅ Get the correct identity
  //   const participantIdentity = participant.identity.trim().toLowerCase();
  //   console.log(`✅ Found participant: ${participantIdentity}`);

  //   // ✅ Retrieve existing PeerConnection
  //   let peerConnection = this.peerConnections.get(participantIdentity);
  //   if (!peerConnection) {
  //     console.error(
  //       `❌ No existing peer connection found for whisper target: ${participantIdentity}`,
  //     );
  //     console.log("📌 Available peer connections:", this.peerConnections);
  //     return;
  //   }

  //   console.log(
  //     `✅ Found existing peer connection for ${participantIdentity}, setting up tracks...`,
  //   );

  //   // 🔹 (Proceed with handling tracks, audio, etc.)
  // }

  /** Stop Whisper: Unmute Self, Enable Target's Audio, Resubscribe Others */
  stopWhisperreciver() {
    console.log("🛑 Stopping Whisper, restoring normal audio");
    //   this.actions.enableMicrophone();
    // ✅ Unmute self
    // this.room.localParticipant.audioTrackPublications.forEach((publication) => {
    //   publication.track?.unmute();
    //   console.log("🔊 Unmuted self");
    // });

    // ✅ Resubscribe to all participants
    for (const participant of this.room.remoteParticipants.values()) {
      for (const publication of participant.audioTrackPublications.values()) {
        publication.setSubscribed(true);
        console.log(`✅ Resubscribed to ${participant.identity}`);
      }
    }

    // ✅ Emit Whisper Stop Signal
    //this.emitDataMessage("whisper-stop", { action: WhisperControlActions.Stop });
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

  // private onDataReceived = async (
  //   payload: Uint8Array,
  //   participant?: RemoteParticipant, // The sender of the data
  //   kind?: DataPacket_Kind,
  //   topic?: string,
  // ) => {
  //   console.log("onDataReceived Triggered - Topic:", topic);

  //   if (topic === AvRoomDataChannelTopics.WhisperEvents) {
  //     try {
  //       const decodedMessage = new TextDecoder().decode(payload);
  //       const message: DataMessagewhisperInterface<any> =
  //         JSON.parse(decodedMessage);
  //       console.log("Received Whisper Data:", message);

  //       if (!participant) {
  //         console.error("No participant found for the whisper event.");
  //         return;
  //       }
  //       if (!this.room.localParticipant) {
  //         console.error("DataChannel is not initialized! Cannot send message.");
  //         return;
  //       }

  //       // Retrieve or create peer connection
  //       let peerConnection = this.peerConnections.get(participant.identity);
  //       if (!peerConnection) {
  //         console.log("Creating new PeerConnection for:", participant.identity);
  //         peerConnection = new RTCPeerConnection();
  //         this.peerConnections.set(participant.identity, peerConnection);
  //       }
  //       if (message.event === "whisper-offer") {
  //         console.log("Processing Whisper Offer...");

  //         let { offer } = message.data;

  //         // ✅ Ensure offer is parsed properly
  //         if (typeof offer === "string") {
  //           try {
  //             offer = JSON.parse(offer);
  //           } catch (error) {
  //             console.error("Invalid JSON SDP Offer:", offer);
  //             return;
  //           }
  //         }

  //         // ✅ Validate offer structure
  //         if (
  //           !offer ||
  //           typeof offer !== "object" ||
  //           !offer.sdp ||
  //           !offer.type
  //         ) {
  //           console.error("Invalid SDP Offer structure:", offer);
  //           return;
  //         }

  //         try {
  //           console.log("Setting Remote Description with SDP Offer:", offer);
  //           const remoteDescription = new RTCSessionDescription(offer);
  //           await peerConnection.setRemoteDescription(remoteDescription);
  //           console.log("Remote Description Set Successfully");
  //           console.log("Creating SDP Answer...");
  //           const answer = await peerConnection.createAnswer();
  //           console.log("SDP Answer Created:", answer.sdp);

  //           await peerConnection.setLocalDescription(answer);
  //           console.log("Local SDP Answer Set Successfully");

  //           console.log("Sending Whisper Answer to:", participant.identity);
  //           this.emitDataMessage(
  //             "whisper-answer",
  //             {
  //               action: WhisperControlActions.Answer,
  //               answer: JSON.stringify(answer),
  //             },
  //             { reliable: true, destinationIdentities: [participant.identity] },
  //           );
  //         } catch (error) {
  //           console.error("Error setting Remote Description:", error, offer);
  //         }
  //       }

  //       // Handle Answer
  //       else if (message.event === "whisper-answer") {
  //         console.log("Processing Whisper Answer...");
  //         const { answer } = message.data;

  //         try {
  //           if (peerConnection.signalingState !== "stable") {
  //             await peerConnection.setRemoteDescription(
  //               new RTCSessionDescription(answer),
  //             );
  //           } else {
  //             console.warn(
  //               "🚨 Ignoring duplicate setRemoteDescription call: Connection is already stable.",
  //             );
  //           }
  //           console.log("Remote SDP Answer Set Successfully.", answer);
  //         } catch (error) {
  //           console.error("Error setting remote answer:", error);
  //         }
  //       }

  //       // Handle ICE Candidates
  //       else if (message.event === "whisper-ice") {
  //         const { candidate } = message.data;
  //         console.log("📥 Received ICE Candidate:", candidate);

  //         if (!peerConnection) {
  //           console.warn("⚠️ No peer connection found for ICE Candidate.");
  //           return;
  //         }
  //         if (!candidate) {
  //           console.warn("❌ No ICE Candidate received.");
  //           return;
  //         }

  //         try {
  //           await peerConnection.addIceCandidate(
  //             new RTCIceCandidate(candidate),
  //           );
  //           console.log("✅ ICE Candidate added successfully.");
  //         } catch (error) {
  //           console.error("🚨 Error adding ICE Candidate:", error);
  //         }
  //       } else if (message.event === "whisper-start") {
  //         console.log(`🎤 Whisper Start received for ${message.data.targetId}`);

  //         if (
  //           this.currentWhisperTarget &&
  //           this.currentWhisperTarget !== message.data.targetId
  //         ) {
  //           console.warn(
  //             `🚫 Ignoring whisper-start. Already whispering with ${this.currentWhisperTarget}`,
  //           );
  //           return;
  //         }

  //         // ✅ Start whisper with received target ID
  //         this.startWhisperreciver(message.data.targetId);
  //       } else if (message.event === "whisper-stop") {
  //         console.log(`🔇 Whisper Stop received`);
  //         this.stopWhisperreciver();
  //       }

  //       // Emit event to data channel
  //       if (this.dataChannel) {
  //         console.log("Emitting Data to DataChannel...");
  //         this.dataChannel.emit(message.event, {
  //           payload: message.data,
  //           participant,
  //           kind,
  //           topic,
  //         });
  //       }
  //     } catch (error) {
  //       console.error("Error decoding DataChannel message:", error);
  //     }
  //   }
  // };

  // Store ICE candidates if the remote description is not set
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
            "❌ DataChannel is not initialized! Cannot send message.",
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
              audioElement.muted = false;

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
          const { answer } = message.data;

          try {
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

          // ✅ Start listening for audio from the whisper sender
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

        // ✅ Emit event to DataChannel
        if (this.dataChannel) {
          this.dataChannel.emit(message.event, {
            payload: message.data,
            participant,
            kind,
            topic,
          });
        }
      } catch (error) {
        console.error("🚨 Error decoding DataChannel message:", error);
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
        "Cannot send DataChannel message: Room is not connected.",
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
        console.error("Error sending DataChannel message:", error);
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
