import { Room, RoomEvent, RemoteParticipant } from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";
import { Subject } from "rxjs";

export class AVWhisperParticipant {
  private terminated: boolean = false;
  private peer?: RTCPeerConnection;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];
  readonly iceCandidateSubject: Subject<RTCIceCandidate> = new Subject();
  readonly offerSubject: Subject<string> = new Subject();
  constructor(
    public readonly identity: string,
    private readonly container: HTMLDivElement,
    private readonly configuration?: RTCConfiguration,
  ) {}

  connect() {
    if (this.peer) {
      this.peer.close();
    }
    this.peer = new RTCPeerConnection(this.configuration);
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    this.peer.createOffer().then((offer) => {
      if (offer.sdp) {
        this.offerSubject.next(offer.sdp);
      }
    });
  }

  private reconnect() {
    if (this.terminated) return;
    this.pendingIceCandidates = [];
  }

  async addAnswer(sdp: string) {
    try {
      await this.peer?.setRemoteDescription({ type: "answer", sdp });
      this.pendingIceCandidates.forEach((candidate) => {
        this.peer?.addIceCandidate(candidate);
      });
      this.pendingIceCandidates = [];
    } catch (e) {
      setTimeout(() => {
        this.reconnect();
      }, 100);
    }
  }

  addIceCandidate(candidate: RTCIceCandidateInit) {
    if (this.peer?.connectionState === "connected") {
      if (this.peer?.remoteDescription) {
        this.peer?.addIceCandidate(candidate);
      }
    } else {
      this.pendingIceCandidates.push(candidate);
    }
  }

  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate) {
      this.iceCandidateSubject.next(event.candidate);
    }
  };

  mute() {}
  unmute() {}

  close() {
    this.terminated = true;
    this.iceCandidateSubject.complete();
  }
}

export class AVWhisperRoom {
  private participants: Map<string, AVWhisperParticipant> = new Map();

  constructor(
    private readonly room: Room,
    private readonly container: HTMLDivElement,
  ) {
    this.room.on(RoomEvent.Connected, this.onConnect);
    this.room.remoteParticipants.forEach((item) => {
      this.addParticipant(item.identity);
    });
  }

  private onConnect = () => {
    this.room
      .on(RoomEvent.ParticipantConnected, this.onParticipantConnected)
      .on(RoomEvent.ParticipantDisconnected, this.onParticipantDisconnected)
      .on(RoomEvent.DataReceived, this.onDataReceived)
      .once(RoomEvent.Disconnected, this.onDisconnect);
  };

  private onDisconnect = () => {
    this.room
      .off(RoomEvent.ParticipantConnected, this.onParticipantConnected)
      .off(RoomEvent.ParticipantDisconnected, this.onParticipantDisconnected)
      .off(RoomEvent.DataReceived, this.onDataReceived);
    this.close();
  };

  private onParticipantConnected = (participant: RemoteParticipant) => {
    this.addParticipant(participant.identity);
  };

  private onParticipantDisconnected = (participant: RemoteParticipant) => {
    this.removeParticipant(participant.identity);
  };

  private addParticipant(id: string) {
    if (!this.participants.has(id)) {
      const participant = new AVWhisperParticipant(id, this.container);
      this.participants.set(id, participant);
    }
  }

  private removeParticipant(id: string) {
    if (this.participants.has(id)) {
      const remoteParticipant = this.participants.get(id);
      if (remoteParticipant) {
        remoteParticipant.close();
        this.participants.delete(id);
      }
    }
  }

  private onDataReceived = (
    payload: Uint8Array,
    participant?: RemoteParticipant,
    kind?: DataPacket_Kind,
    topic?: string,
  ) => {};

  private close() {
    for (const remoteParticipantIdentity of this.participants.keys()) {
      this.removeParticipant(remoteParticipantIdentity);
    }
  }

  startWhisper(id: string) {
    if (!this.participants.has(id)) {
      const participant = this.participants.get(id);
      if (participant) {
        participant.unmute();
      }
    }
  }

  stopWhisper(id: string) {
    if (!this.participants.has(id)) {
      const participant = this.participants.get(id);
      if (participant) {
        participant.mute();
      }
    }
  }
}
