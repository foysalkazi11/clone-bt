import { RemoteParticipant, Room, RoomEvent } from "livekit-client";
import { DataPacket_Kind } from "@livekit/protocol";
import { Subject } from "rxjs";

export class AVWhisperParticipant {
  readonly iceCandidateSubject: Subject<RTCIceCandidate> = new Subject();
  readonly offerSubject: Subject<string> = new Subject();
  private terminated: boolean = false;
  private peer?: RTCPeerConnection;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];

  private readonly audioElement: HTMLAudioElement;
  private readonly remoteMediaStream: MediaStream;
  private localMediaStream?: MediaStream;
  constructor(
    public readonly identity: string,
    private readonly container: HTMLDivElement,
    private readonly configuration?: RTCConfiguration,
  ) {
    this.remoteMediaStream = new MediaStream();
    this.audioElement = document.createElement("audio");
    this.audioElement.srcObject = this.remoteMediaStream;
    this.audioElement.style.display = "none";
    this.container.append(this.audioElement);
  }

  connect() {
    if (this.peer) {
      this.peer.close();
    }
    this.clearRemoteTracks();
    this.peer = new RTCPeerConnection(this.configuration);
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    this.peer.addEventListener("track", this.onTrack);
    this.peer.createOffer().then((offer) => {
      if (offer.sdp) {
        this.offerSubject.next(offer.sdp);
      }
    });
  }

  private clearRemoteTracks() {
    this.remoteMediaStream.getTracks().forEach((track) => {
      this.remoteMediaStream.removeTrack(track);
    });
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

  async addIceCandidate(candidate: RTCIceCandidateInit) {
    if (this.peer?.connectionState === "connected") {
      if (this.peer?.remoteDescription) {
        await this.peer?.addIceCandidate(candidate);
      }
    } else {
      this.pendingIceCandidates.push(candidate);
    }
  }

  mute() {
    if (!this.localMediaStream) return;
    const audioTracks = this.localMediaStream.getAudioTracks();
    audioTracks.forEach((item) => {
      item.enabled = false;
    });
  }

  unmute() {
    if (!this.localMediaStream) return;
    const audioTracks = this.localMediaStream.getAudioTracks();
    audioTracks.forEach((item) => {
      item.enabled = true;
    });
  }

  close() {
    this.terminated = true;
    this.iceCandidateSubject.complete();
    this.container.removeChild(this.audioElement);
  }

  private reconnect() {
    if (this.terminated) return;
    this.pendingIceCandidates = [];
  }

  private onTrack = (track: RTCTrackEvent) => {
    this.remoteMediaStream.addTrack(track.track);
  };

  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate) {
      this.iceCandidateSubject.next(event.candidate);
    }
  };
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
}
