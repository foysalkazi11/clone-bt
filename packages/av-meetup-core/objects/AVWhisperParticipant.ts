import { Subject } from "rxjs";

export class AVWhisperParticipant {
  readonly iceCandidateSubject: Subject<RTCIceCandidate> = new Subject();
  readonly offerSubject: Subject<RTCSessionDescriptionInit> = new Subject();
  private terminated: boolean = false;
  public peer?: RTCPeerConnection;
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

    // this.peer = new RTCPeerConnection(this.configuration);
  }
  public getPeerConnection(): RTCPeerConnection | undefined {
    return this.peer;
  }
  /**  Establish Peer Connection and Create Offer */

  connect() {
    console.log(`🔹 Connecting Whisper Participant: ${this.identity}`);

    if (this.peer) {
      console.log(" Closing previous peer connection...");
      this.peer.close();
    }
    this.clearRemoteTracks();

    //  Create new RTCPeerConnection
    this.peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    console.log(" Created RTCPeerConnection");

    // Handle ICE Connection State Changes
    this.peer.addEventListener(
      "connectionstatechange",
      this.onIceConnectionStateChange,
    );
    // Handle ICE Candidate Generation
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    //  Handle Remote Tracks
    this.peer.addEventListener("track", this.onTrack);

    // Add Dummy Track to force ICE Candidate Generation
    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      this.localMediaStream = stream;
      const audioTrack = stream.getAudioTracks()[0];
      this.peer?.addTrack(audioTrack, stream);
      console.log(" Dummy Audio Track Added for ICE Candidate Generation");
    });

    this.peer.createDataChannel("messaging");

    // Create Offer
    this.peer.createOffer().then((offer) => {
      if (offer.sdp) {
        console.log("SDP Offer Created:", offer.sdp);
        this.peer?.setLocalDescription(offer);

        // ✅ Send the entire RTCSessionDescriptionInit object, not just the SDP string
        this.offerSubject.next(offer);
      }
    });
  }

  /**  Clears previous remote tracks */
  private clearRemoteTracks() {
    this.remoteMediaStream.getTracks().forEach((track) => {
      this.remoteMediaStream.removeTrack(track);
    });
  }

  /**  Handles receiving an SDP Answer */
  async addAnswer(sdp: string) {
    console.log(" Received SDP Answer:", sdp);
    try {
      await this.peer?.setRemoteDescription({ type: "answer", sdp });
      console.log(" SDP Answer Set as Remote Description");

      // Add any pending ICE Candidates
      this.pendingIceCandidates.forEach((candidate) => {
        console.log("🔹 Adding Pending ICE Candidate:", candidate);
        this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      });
      this.pendingIceCandidates = [];
    } catch (e) {
      console.error(" Failed to set answer:", e);
      setTimeout(() => {
        this.reconnect();
      }, 100);
    }
  }
  async addIceCandidate(candidate: RTCIceCandidateInit) {
    console.log("🔹 Received ICE Candidate:", candidate);
    if (this.peer?.remoteDescription) {
      console.log(" ICE Candidate Added:", candidate);
      await this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
    } else {
      console.log(
        " Storing ICE Candidate (Peer not connected yet):",
        candidate,
      );
      this.pendingIceCandidates.push(candidate);
    }
  }

  /**  Mutes the participant */
  mute() {
    console.log(" Muting...");
    if (!this.localMediaStream) return;
    this.localMediaStream
      .getAudioTracks()
      .forEach((item) => (item.enabled = false));
  }

  /**  Unmutes the participant */
  unmute() {
    console.log(" Unmuting...");
    if (!this.localMediaStream) return;
    this.localMediaStream
      .getAudioTracks()
      .forEach((item) => (item.enabled = true));
  }

  /**  Closes the connection */
  close() {
    console.log(` Closing Whisper for ${this.identity}`);
    this.terminated = true;
    this.iceCandidateSubject.complete();
    this.container.removeChild(this.audioElement);
    this.peer?.close();
  }

  private reconnect() {
    if (this.terminated) return;
    console.log(" Reconnecting...");
    this.pendingIceCandidates = [];
  }

  /**  Handles Remote Track */
  private onTrack = (track: RTCTrackEvent) => {
    console.log(" Remote Track Received:", track.track);
    this.remoteMediaStream.addTrack(track.track);
  };

  /**  Handles ICE Candidate */

  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate) {
      console.log("🔹 ICE Candidate Generated:", event.candidate);
      this.iceCandidateSubject.next(event.candidate);
    } else {
      console.log(" ICE Candidate gathering complete.");
    }
  };

  private onIceConnectionStateChange = () => {
    if (!this.peer) {
      console.warn(" RTCPeerConnection is undefined!");
      return;
    }

    console.log("🔄 ICE Connection State:", this.peer.iceConnectionState);

    if (this.peer.iceConnectionState === "failed") {
      console.error(" ICE Negotiation Failed. Restarting ICE...");
      this.peer.restartIce();
    }
  };
}
