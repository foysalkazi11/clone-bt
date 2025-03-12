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
  private dataChannel?: RTCDataChannel; // Store the DataChannel

  constructor(
    public readonly identity: string,
    private readonly container: HTMLDivElement,
    private readonly configuration?: RTCConfiguration,
  ) {
    this.remoteMediaStream = new MediaStream();
    this.audioElement = document.createElement("audio");
    this.audioElement.srcObject = this.remoteMediaStream;
    this.audioElement.autoplay = true; // ✅ Ensure remote audio auto-plays
    this.audioElement.style.display = "none";
    this.container.append(this.audioElement);
  }

  public getPeerConnection(): RTCPeerConnection | undefined {
    return this.peer;
  }

  /** Establish Peer Connection and Create Offer */
  // async connect() {
  //   console.log(`🔹 Connecting Whisper Participant: ${this.identity}`);

  //   if (this.peer) {
  //     console.log(" Closing previous peer connection...");
  //     this.peer.close();
  //   }
  //   this.clearRemoteTracks();

  //   // ✅ Create new RTCPeerConnection
  //   this.peer = new RTCPeerConnection({
  //     iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
  //   });
  //   console.log("✅ Created RTCPeerConnection");

  //   // ✅ Handle ICE Candidate Events
  //   this.peer.addEventListener("icecandidate", this.onIceCandidate);
  //   this.peer.addEventListener("track", this.onTrack);
  //   this.peer.addEventListener(
  //     "connectionstatechange",
  //     this.onIceConnectionStateChange,
  //   );

  //   try {
  //     // ✅ Get local audio track
  //     const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  //     this.localMediaStream = stream;
  //     const audioTrack = stream.getAudioTracks()[0];

  //     if (audioTrack) {
  //       // ✅ Prevent duplicate tracks from being added
  //       const senders = this.peer.getSenders();
  //       if (!senders.some((sender) => sender.track?.id === audioTrack.id)) {
  //         this.peer.addTrack(audioTrack, stream);
  //         console.log("🎤 Local Audio Track Added for Whisper");
  //       } else {
  //         console.warn("⚠️ Audio track already exists in the peer connection.");
  //       }
  //     } else {
  //       console.warn("⚠️ No audio track found in local stream.");
  //     }
  //   } catch (error) {
  //     console.error("❌ Error accessing local audio:", error);
  //     return;
  //   }

  //   // ✅ Create DataChannel (Optional)
  //   this.peer.createDataChannel("messaging");

  //   // ✅ Create and send SDP Offer
  //   try {
  //     const offer = await this.peer.createOffer();
  //     await this.peer.setLocalDescription(offer);
  //     console.log("📡 Sending SDP Offer:", offer.sdp);
  //     this.offerSubject.next(offer);
  //   } catch (error) {
  //     console.error("❌ Error creating SDP Offer:", error);
  //   }
  // }
  private static peerConnections = new Map<string, RTCPeerConnection>();

  // ✅ Save connection in state
  private saveConnectionState(identity: string, connection: RTCPeerConnection) {
    AVWhisperParticipant.peerConnections.set(identity, connection);
    console.log(`📌 Peer Connection saved for ${identity}`);
  }

  // ✅ Get stored connection
  public static getConnection(identity: string): RTCPeerConnection | undefined {
    return AVWhisperParticipant.peerConnections.get(identity);
  }

  async connect() {
    console.log(`🔹 Connecting Whisper Participant: ${this.identity}`);

    if (this.peer) {
      console.log(" Closing previous peer connection...");
      this.peer.close();
    }
    this.clearRemoteTracks();

    // ✅ Create new RTCPeerConnection
    // this.peer = new RTCPeerConnection({
    //   iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    // });
    // console.log("✅ Created RTCPeerConnection");
    // ✅ Create new RTCPeerConnection
    this.peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    console.log("✅ Created RTCPeerConnection");

    // ✅ Store peer connection in state
    this.saveConnectionState(this.identity, this.peer);

    // ✅ Handle ICE Candidate Events
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    this.peer.addEventListener("track", this.onTrack);
    this.peer.addEventListener(
      "connectionstatechange",
      this.onIceConnectionStateChange,
    );

    // ✅ Create and store DataChannel for Messaging
    this.dataChannel = this.peer.createDataChannel("messaging");
    this.setupDataChannel(this.dataChannel);

    try {
      // ✅ Get local audio track
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.localMediaStream = stream;
      const audioTrack = stream.getAudioTracks()[0];

      if (audioTrack) {
        const senders = this.peer.getSenders();
        if (!senders.some((sender) => sender.track?.id === audioTrack.id)) {
          this.peer.addTrack(audioTrack, stream);
          console.log("🎤 Local Audio Track Added for Whisper");
        } else {
          console.warn("⚠️ Audio track already exists in the peer connection.");
        }
      } else {
        console.warn("⚠️ No audio track found in local stream.");
      }
    } catch (error) {
      console.error("❌ Error accessing local audio:", error);
      return;
    }

    // ✅ Create and send SDP Offer
    try {
      const offer = await this.peer.createOffer();
      await this.peer.setLocalDescription(offer);
      console.log("📡 Sending SDP Offer:", offer.sdp);
      this.offerSubject.next(offer);
    } catch (error) {
      console.error("❌ Error creating SDP Offer:", error);
    }
  }

  /** Clears previous remote tracks */
  private clearRemoteTracks() {
    this.remoteMediaStream.getTracks().forEach((track) => {
      this.remoteMediaStream.removeTrack(track);
    });
  }
  private setupDataChannel(dataChannel: RTCDataChannel) {
    dataChannel.onclose = () => {
      console.log("⚠️ DataChannel is Closed!");
    };

    dataChannel.onmessage = (event) => {
      console.log("📩 Received Message on DataChannel:", event.data);
    };

    dataChannel.onopen = () => {
      console.log("✅ DataChannel is Open for Messaging!");
    };
  }

  sendMessage(message: string) {
    if (
      this.peer &&
      this.dataChannel &&
      this.dataChannel.readyState === "open"
    ) {
      console.log(`📤 Sending Message: "${message}"`);
      this.dataChannel.send(message);
    } else {
      console.warn("⚠️ No open DataChannel available to send message.");
    }
  }

  /** Handles SDP Answer */
  async addAnswer(sdp: string) {
    console.log("📩 Received SDP Answer:", sdp);
    try {
      await this.peer?.setRemoteDescription(
        new RTCSessionDescription({ type: "answer", sdp }),
      );
      console.log("✅ SDP Answer Set as Remote Description");

      // ✅ Process pending ICE candidates
      this.pendingIceCandidates.forEach((candidate) => {
        console.log("🔹 Adding Pending ICE Candidate:", candidate);
        this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      });
      this.pendingIceCandidates = [];
    } catch (error) {
      console.error("❌ Failed to set remote SDP Answer:", error);
      setTimeout(() => this.reconnect(), 100);
    }
  }

  async addIceCandidate(candidate: RTCIceCandidateInit) {
    console.log("📩 Received ICE Candidate:", candidate);
    if (this.peer?.remoteDescription) {
      await this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      console.log("✅ ICE Candidate Added:", candidate);
    } else {
      console.warn(
        "⚠️ Storing ICE Candidate (Peer not connected yet):",
        candidate,
      );
      this.pendingIceCandidates.push(candidate);
    }
  }

  /** Mutes the participant */
  mute() {
    console.log("🔇 Muting Whisper...");
    this.localMediaStream
      ?.getAudioTracks()
      .forEach((track) => (track.enabled = false));
  }

  /** Unmutes the participant */
  unmute() {
    console.log("🔊 Unmuting Whisper...");
    this.localMediaStream
      ?.getAudioTracks()
      .forEach((track) => (track.enabled = true));
  }

  /** Closes the connection */
  close() {
    console.log(`🔌 Closing Whisper for ${this.identity}`);
    this.terminated = true;
    this.iceCandidateSubject.complete();
    this.audioElement.remove();

    // ✅ Stop all local media tracks before closing
    this.localMediaStream?.getTracks().forEach((track) => track.stop());
    this.peer?.close();
  }

  private reconnect() {
    if (this.terminated) return;
    console.log("🔄 Reconnecting...");
    this.pendingIceCandidates = [];
  }

  /** Handles Remote Track */
  onTrack = (event: RTCTrackEvent) => {
    console.log("🎧 Remote Audio Track Received:", event.track);
    this.remoteMediaStream.addTrack(event.track);
  };

  /** Handles ICE Candidate */
  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate) {
      console.log("📡 ICE Candidate Generated:", event.candidate);
      this.iceCandidateSubject.next(event.candidate);
    } else {
      console.log("✅ ICE Candidate gathering complete.");
    }
  };

  private onIceConnectionStateChange = () => {
    if (!this.peer) {
      console.warn("⚠️ RTCPeerConnection is undefined!");
      return;
    }

    console.log("🔄 ICE Connection State:", this.peer.iceConnectionState);

    if (this.peer.iceConnectionState === "failed") {
      console.error("❌ ICE Negotiation Failed. Restarting ICE...");
      this.peer.restartIce();
    }
  };
}
