import { DataPublishOptions, RemoteParticipant, Room, RoomEvent } from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";
import { Subject } from "rxjs";
import { AVWhisperParticipant } from "./AVWhisperParticipant";
import { RxTypedEmitter } from "@av-meetup-core/utility";
import { 
  AvRoomDataChannelTopics, 
  DataMessagewhisperInterface, 
  //MeetupDataChannelEvents, 
  MeetupDataChannelwhisperEvents,WhisperControlActions 
} from "@av-meetup-react/types";
//import { WhisperControlActions } from "@av-meetup-react/types"; 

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
    options?: DataPublishOptions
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

  constructor(
    private readonly room: Room,
    private readonly container: HTMLDivElement,
  ) {
    this.room.on(RoomEvent.Connected, this.onConnect);
    this.room.remoteParticipants.forEach((item) => {
      this.addParticipant(item.identity);
      console.log(" constructor this.room.state === connected",item.identity);
      if (this.room.state === "connected") {
        this.onConnect(); // 🔹 Ensure it runs if already connected
      }
    });
    
  }

/** Start Whisper: Mute Self, Disable Target's Audio Tracks, Unsubscribe Others */
startWhisper(id: string) {
  console.log("🔊 Starting Whisper with:", id);

  // ✅ Mute self
  this.room.localParticipant.audioTrackPublications.forEach((publication) => {
    publication.track?.mute();
    console.log("🔇 Muted self");
  });

  // ✅ Unsubscribe from all except the whisper target
  for (const participant of this.room.remoteParticipants.values()) {
    for (const publication of participant.audioTrackPublications.values()) {
      publication.setSubscribed(participant.identity === id);
      console.log(
        `🎙 ${participant.identity === id ? "Subscribed" : "Unsubscribed"} from ${participant.identity}`
      );
    }
  }

  // ✅ Emit Whisper Start Signal
  this.emitDataMessage("whisper-start", { action: WhisperControlActions.Start, targetId: id });
}

/** Stop Whisper: Unmute Self, Enable Target's Audio, Resubscribe Others */
stopWhisper() {
  console.log("🛑 Stopping Whisper, restoring normal audio");

  // ✅ Unmute self
  this.room.localParticipant.audioTrackPublications.forEach((publication) => {
    publication.track?.unmute();
    console.log("🔊 Unmuted self");
  });

 
  // ✅ Resubscribe to all participants
  for (const participant of this.room.remoteParticipants.values()) {
    for (const publication of participant.audioTrackPublications.values()) {
      publication.setSubscribed(true);
      console.log(`✅ Resubscribed to ${participant.identity}`);
    }
  }

  // ✅ Emit Whisper Stop Signal
  this.emitDataMessage("whisper-stop", { action: WhisperControlActions.Stop });
}
startWhisperreciver(id: string) {
  console.log("🔊 Starting Whisper with:", id);

  // ✅ Mute self
  this.room.localParticipant.audioTrackPublications.forEach((publication) => {
    publication.track?.mute();
    console.log("🔇 Muted self");
  });

  // ✅ Unsubscribe from all except the whisper target
  for (const participant of this.room.remoteParticipants.values()) {
    for (const publication of participant.audioTrackPublications.values()) {
      publication.setSubscribed(participant.identity === id);
      console.log(
        `🎙 ${participant.identity === id ? "Subscribed" : "Unsubscribed"} from ${participant.identity}`
      );
    }
  }

  // ✅ Emit Whisper Start Signal
 // this.emitDataMessage("whisper-start", { action: WhisperControlActions.Start, targetId: id });
}

/** Stop Whisper: Unmute Self, Enable Target's Audio, Resubscribe Others */
stopWhisperreciver() {
  console.log("🛑 Stopping Whisper, restoring normal audio");

  // ✅ Unmute self
  this.room.localParticipant.audioTrackPublications.forEach((publication) => {
    publication.track?.unmute();
    console.log("🔊 Unmuted self");
  });

 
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

  
  // /** Start whispering (Unmute participant) */
  // startWhisper(id: string) {
   
  //   const participant = this.participants.get(id);
  //   console.log("startWhisper participant id",id,"participant",participant);
  //   if (participant) {
  //     participant.unmute();
  //   }





  // }

  // /** Stop whispering (Mute participant) */
  // stopWhisper(id: string) {
  //   const participant = this.participants.get(id);
  //   if (participant) {
  //     participant.mute();
  //   }
  // }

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

      participant.offerSubject.subscribe((offer) => this.onOfferGenerate(id, offer));
      participant.iceCandidateSubject.subscribe((candidate) => {
        console.log(`✅ ICE Candidate detected for ID: ${id}:`, candidate);
        if (!candidate) {
            console.warn("❌ No ICE Candidate received.");
        }
        this.onIceCandadatesGenerate(id, candidate);
    });
    
      participant.connect();
    }
  }

  private onOfferGenerate = (id: string, offer: RTCSessionDescriptionInit) => {
    console.log("onOfferGenerate Triggered for:", id, "Offer:", offer);
  
    if (!offer || typeof offer !== "object" || !offer.sdp || !offer.type) {
      console.error("Invalid SDP Offer structure:", offer);
      return;
    }
  
    console.log("emitDataMessage whisper-offer");
  
    this.emitDataMessage("whisper-offer", { 
      action: WhisperControlActions.Offer, 
       offer:JSON.stringify(offer), //  Now ensuring it's a proper RTCSessionDescriptionInit object
    }, {
      reliable: true,
      destinationIdentities: [id],
    });
  };


  // private onIceCandadatesGenerate = (id:string, candidate:RTCIceCandidateInit) => {
  //   console.log("onIceCandadatesGenerate is working");
  //   this.emitDataMessage("whisper-ice", { action: WhisperControlActions.IceCandidate, candidate  },
  //     {
  //       reliable: true,
  //       destinationIdentities: [id],
  //     },);

  // }



  private onIceCandadatesGenerate = (id: string, candidate: RTCIceCandidateInit) => {
    if (!candidate) {
        console.warn("❌ No ICE Candidate to send.");
        return;
    }
    console.log(`📡 Sending ICE Candidate to ${id}:`, candidate);
    this.emitDataMessage(
        "whisper-ice", 
        { action: WhisperControlActions.IceCandidate, candidate }, 
        { reliable: true, destinationIdentities: [id] }
    );
};

  /** Remove a participant */
  private removeParticipant=(id: string) => {
    const remoteParticipant = this.participants.get(id);
    if (remoteParticipant) {
      remoteParticipant.close();
      this.participants.delete(id);
    }
  }

  private peerConnections: Map<string, RTCPeerConnection> = new Map();

private onDataReceived = async ( 
  payload: Uint8Array,
  participant?: RemoteParticipant, // The sender of the data
  kind?: DataPacket_Kind,
  topic?: string,
) => {
  console.log("onDataReceived Triggered - Topic:", topic);

  if (topic === AvRoomDataChannelTopics.WhisperEvents) {
    try {
      const decodedMessage = new TextDecoder().decode(payload);
      const message: DataMessagewhisperInterface<any> = JSON.parse(decodedMessage);
      console.log("Received Whisper Data:", message);

      if (!participant) {
        console.error("No participant found for the whisper event.");
        return;
      }
      if (!this.room.localParticipant) {
        console.error("❌ DataChannel is not initialized! Cannot send message.");
        return;
      }
      
      // Retrieve or create peer connection
      let peerConnection = this.peerConnections.get(participant.identity);
      if (!peerConnection) {
        console.log("Creating new PeerConnection for:", participant.identity);
        peerConnection = new RTCPeerConnection();
        this.peerConnections.set(participant.identity, peerConnection);
      }
      if (message.event === "whisper-offer") {
        console.log("Processing Whisper Offer...");
      
        let { offer } = message.data;
      
        // ✅ Ensure offer is parsed properly
        if (typeof offer === "string") {
          try {
            offer = JSON.parse(offer);
          } catch (error) {
            console.error("Invalid JSON SDP Offer:", offer);
            return;
          }
        }
      
        // ✅ Validate offer structure
        if (!offer || typeof offer !== "object" || !offer.sdp || !offer.type) {
          console.error("Invalid SDP Offer structure:", offer);
          return;
        }
      
        try {
          console.log("Setting Remote Description with SDP Offer:", offer);
          const remoteDescription = new RTCSessionDescription(offer);
          await peerConnection.setRemoteDescription(remoteDescription);
          console.log("Remote Description Set Successfully");
          console.log("Creating SDP Answer...");
              const answer = await peerConnection.createAnswer();
              console.log("SDP Answer Created:", answer.sdp);
    
              await peerConnection.setLocalDescription(answer);
              console.log("Local SDP Answer Set Successfully");
    
              console.log("Sending Whisper Answer to:", participant.identity);
              this.emitDataMessage(
                "whisper-answer",
                { action: WhisperControlActions.Answer, answer: JSON.stringify(answer) },
                { reliable: true, destinationIdentities: [participant.identity] }
              );
        } catch (error) {
          console.error("Error setting Remote Description:", error, offer);
        }
      }


      // Handle Answer
      else if (message.event === "whisper-answer") {
        console.log("Processing Whisper Answer...");
        const { answer } = message.data;

        try {
          if (peerConnection.signalingState !== "stable") {
            await peerConnection.setRemoteDescription(new RTCSessionDescription(answer));
          } else {
            console.warn("🚨 Ignoring duplicate setRemoteDescription call: Connection is already stable.");
          }
             console.log("Remote SDP Answer Set Successfully.",answer);
        } catch (error) {
          console.error("Error setting remote answer:", error);
        }
      }

      // Handle ICE Candidates
      else if (message.event === "whisper-ice") {
       
        const { candidate } = message.data;
        console.log("📥 Received ICE Candidate:", candidate);
    
        if (!peerConnection) {
            console.warn("⚠️ No peer connection found for ICE Candidate.");
            return;
        }
        if (!candidate) {
            console.warn("❌ No ICE Candidate received.");
            return;
        }
    
        try {
            await peerConnection.addIceCandidate(new RTCIceCandidate(candidate));
            console.log("✅ ICE Candidate added successfully.");
        } catch (error) {
            console.error("🚨 Error adding ICE Candidate:", error);
        }
      }
      
      
      
      if (message.event === "whisper-start") {
        console.log(`🎤 Whisper Start received for ${message.data.targetId}`);
        this.startWhisperreciver(message.data.targetId);
      } else if (message.event === "whisper-stop") {
        console.log(`🔇 Whisper Stop received`);
        this.stopWhisperreciver();
      }

      // Emit event to data channel
      if (this.dataChannel) {
        console.log("Emitting Data to DataChannel...");
        this.dataChannel.emit(message.event, {
          payload: message.data,
          participant,
          kind,
          topic,
        });
      }
    } catch (error) {
      console.error("Error decoding DataChannel message:", error);
    }
  }
};

  /** Send WebRTC Signaling Data */
  async emitDataMessage<EventType extends keyof MeetupDataChannelwhisperEvents>(
    event: EventType,
    data: MeetupDataChannelwhisperEvents[EventType],
    options: DataPublishOptions = { reliable: true, topic: AvRoomDataChannelTopics.WhisperEvents },
  ) { if (!this.room || this.room.state !== "connected") {
    console.error("Cannot send DataChannel message: Room is not connected.",this.room , this.room.state );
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
  public startWhisperTest(id: string) {
    console.log(" Starting Whisper Test with:");
    
    const participant = this.participants.get(id);
   
    if (!participant) {
        console.warn(" Participant not found for whisper test:", id);
        return;
    }

    console.log(" Starting Whisper Test with:", id);
    participant.connect(); // Start Peer Connection

    participant.getPeerConnection()?.createOffer().then((offer) => {
      if (!offer.sdp) {
          console.error(" Error: SDP is undefined!");
          return;
      }
      
      console.log(" Sending Whisper Offer:", offer.sdp);
      this.emitDataMessage("whisper-offer", { action: WhisperControlActions.Offer, offer: offer.sdp }); //  Fix
  });
  
}


public stopWhisperTest(id: string) {
    const participant = this.participants.get(id);
    if (!participant) {
        console.warn(" Participant not found for whisper stop:", id);
        return;
    }

    console.log(" Stopping Whisper Test with:", id);
    participant.close(); // Close Peer Connection
}

}
