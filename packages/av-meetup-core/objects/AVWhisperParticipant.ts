import { Subject } from "rxjs";
import { RefObject } from "react";

export class AVWhisperParticipant {
  readonly iceCandidateSubject: Subject<RTCIceCandidate> = new Subject();
  private terminated: boolean = false;
  public peer?: RTCPeerConnection;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];

  private readonly audioElement: HTMLAudioElement;
  private readonly remoteMediaStream: MediaStream;
  private localMediaStream?: MediaStream;
  public dataChannel?: RTCDataChannel;
  public remoteAudioTrack?: MediaStreamTrack;
  constructor(
    public readonly identity: string,
    private readonly container: RefObject<HTMLDivElement>,
    private readonly configuration?: RTCConfiguration,
  ) {
    this.remoteMediaStream = new MediaStream();
    this.audioElement = document.createElement("audio");

    this.audioElement.id = `whisper-audio-${identity}`;
    this.audioElement.srcObject = this.remoteMediaStream;
    this.audioElement.autoplay = true; //  Ensure remote audio auto-plays
    this.audioElement.style.display = "none";
    this.audioElement.muted = false;

    this.container.current?.append(this.audioElement);
    console.log(
      ` Audio element created for participant: ${this.identity}`,
      this.container.current,
    );
  }

  public getPeerConnection(): RTCPeerConnection | undefined {
    return this.peer;
  }

  async connect() {
    console.log(`🔹 Connecting Whisper Participant: ${this.identity}`);

    if (this.peer) {
      console.log(" Closing previous peer connection...");
      this.peer.close();
    }
    this.clearRemoteTracks();

    this.peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      ...({ sdpSemantics: "unified-plan" } as any), //  Bypass TypeScript error
    });

    console.log(" Created RTCPeerConnection");
    this.peer.ondatachannel = (event) => {
      console.log(" Received DataChannel:", event.channel);
      this.dataChannel = event.channel;
      this.setupDataChannel(this.dataChannel);
    };

    //  Store peer connection in state
    this.peer.addTransceiver("audio", { direction: "sendrecv" });
    //  Handle ICE Candidate Events
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    this.peer.addEventListener("track", this.onTrack);
    this.peer.addEventListener(
      "connectionstatechange",
      this.onIceConnectionStateChange,
    );

    await this.createTracks(this.peer);

    // //  Create and store DataChannel for Messaging
    this.dataChannel = this.peer.createDataChannel("messaging");
    this.dataChannel.addEventListener("message", console.log);
    this.setupDataChannel(this.dataChannel);
    console.log("create datachannel");
  }

  async createTracks(peer: RTCPeerConnection) {
    try {
      // Get local audio track
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log("Local stream tracks:", stream.getAudioTracks());

      const audioTrack = stream.getAudioTracks()[0];

      if (audioTrack) {
        // 🔇 Disable the local track before adding it if needed
        audioTrack.enabled = false; // <--- 👈 This is what you wanted to do

        const senders = peer.getSenders();
        if (!senders.some((sender) => sender.track?.id === audioTrack.id)) {
          peer.addTrack(audioTrack, stream);
          console.log("🔇 Local Audio Track Added but Muted for Whisper");
        } else {
          console.warn("Audio track already exists in the peer connection.");
        }

        // Save local stream reference for mute/unmute toggling
        this.localMediaStream = stream;
      }

      return stream; // Optional: return stream for external use
    } catch (error) {
      console.error("Error accessing local audio:", error);
      return null;
    }
  }

  async createOffer(options?: RTCOfferOptions) {
    try {
      const offer = await this.peer?.createOffer(options);
      if(offer){
        await this.peer?.setLocalDescription(offer);
      }
      return offer;
    } catch (error) {
      console.error("Error creating SDP Offer:", error);
      return
    }
  }

  public async addLocalTracksToPeerConnection() {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => {
      this.getPeerConnection()?.addTrack(track, stream);
    });
    this.localMediaStream = stream;
  }

  /** Clears previous remote tracks */
  private clearRemoteTracks() {
    this.remoteMediaStream.getTracks().forEach((track) => {
      this.remoteMediaStream.removeTrack(track);
    });
  }

  private setupDataChannel(dataChannel: RTCDataChannel) {
    dataChannel.onclose = () => {
      console.log(" DataChannel is Closed!");
    };

    dataChannel.onmessage = (event) => {
      console.log(" Received Message on DataChannel:", event.data); //  Must appear in logs
    };

    dataChannel.onopen = () => {
      console.log(" DataChannel is Open for Messaging!");
    };
  }

  sendMessage(message: string) {
    if (
      this.peer &&
      this.dataChannel &&
      this.dataChannel.readyState === "open"
    ) {
      console.log(` Sending Message: "${message}"`);
      this.dataChannel.send(message);
    } else {
      console.warn(" No open DataChannel available to send message.");
    }
  }

  async addOffer(offer: RTCSessionDescriptionInit) {
    try {
      await this.peer?.setRemoteDescription(new RTCSessionDescription(offer))
      //  Process pending ICE candidates
      this.pendingIceCandidates.forEach((candidate) => {
        console.log("🔹 Adding Pending ICE Candidate:", candidate);
        this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      });
      this.pendingIceCandidates = [];
    } catch (e) {
      return
    }
  }

  async createAnswer(options?: RTCAnswerOptions) {
    try {
      const answer = await this.peer?.createAnswer(options)
      if(answer){
        await this.peer?.setLocalDescription(answer)
      }
      return answer
    } catch (e) {
      return
    }
  }

  /** Handles SDP Answer */
  async addAnswer(answer: RTCSessionDescriptionInit) {
    console.log(`📥 [${this.identity}] Received SDP Answer:`, answer);
    try {
      await this.peer?.setRemoteDescription(new RTCSessionDescription(answer));
      console.log(" SDP Answer Set as Remote Description");

      //  Process pending ICE candidates
      this.pendingIceCandidates.forEach((candidate) => {
        console.log("🔹 Adding Pending ICE Candidate:", candidate);
        this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      });
      this.pendingIceCandidates = [];
    } catch (error) {
      console.error(" Failed to set remote SDP Answer:", error);
      setTimeout(() => this.reconnect(), 100);
    }
  }

  async addIceCandidate(candidate: RTCIceCandidateInit) {
    console.log(" Received ICE Candidate:", candidate);
    if (this.peer?.remoteDescription) {
      await this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      console.log(" ICE Candidate Added:", candidate);
      this.peer.ondatachannel = (event) => {
        console.log(" Received DataChannel:", event.channel);
        this.dataChannel = event.channel;
        this.setupDataChannel(this.dataChannel); // Ensure message reception is handled
      };
    } else {
      console.warn(
        " Storing ICE Candidate (Peer not connected yet):",
        candidate,
      );
      this.pendingIceCandidates.push(candidate);
    }
  }

  mute() {
    console.log(" Muting Whisper...");

    //  Mute the local microphone (disable audio track)
    this.localMediaStream?.getAudioTracks().forEach((track) => {
      track.enabled = false;
    });

    //  Mute the remote audio track if available
    if (this.remoteAudioTrack) {
      this.remoteAudioTrack.enabled = false;
      console.log(" Muted remote audio track.");
    } else {
      console.warn(" No remote audio track found to mute.");
    }

    //  Find and mute the audio element in the container
    const audioElement = this.container.current?.querySelector(
      "audio",
    ) as HTMLAudioElement;
    console.log(" Audio element unmuted. before", audioElement);
    if (audioElement) {
      audioElement.muted = true;
      console.log(" Audio element muted.");
    } else {
      console.warn(" No audio element found in container.", audioElement);
    }
  }

  /**  Unmute the whisper audio */
  unmute() {
    console.log(" Unmuting Whisper...");
    this.localMediaStream
      ?.getAudioTracks()
      .forEach((track) => (track.enabled = true));

    if (this.remoteAudioTrack) {
      this.remoteAudioTrack.enabled = true;
      console.log(" Unmuted remote audio track.", this.remoteAudioTrack);
    } else {
      console.warn(" No remote audio track found to unmute.");
    }

    //  Check if audio element exists and has a track
    if (this.audioElement && this.audioElement.srcObject) {
      console.log(" Audio element before unmuting:", this.audioElement);
      this.audioElement.muted = false;
      console.log(" Audio element unmuted:", this.audioElement);
    } else {
      console.warn(" Audio element is missing a media stream. Reattaching...");
      if (this.remoteMediaStream.getTracks().length > 0) {
        this.audioElement.srcObject = this.remoteMediaStream;
        this.audioElement.muted = false;
        console.log(" Reattached media stream to audio element.");
      } else {
        console.error(" No available tracks to attach.");
      }
    }

    console.log("Remote Stream:", this.remoteMediaStream);
    setTimeout(() => {
      this.audioElement
        .play()
        .then(() => {
          console.log(" Audio playback started successfully.");
        })
        .catch((error) => {
          console.error(" Audio playback failed:", error);
        });
    }, 500);
  }

  /** Closes the connection */
  close() {
    console.log(` Closing Whisper for ${this.identity}`);
    this.terminated = true;
    this.iceCandidateSubject.complete();
    this.audioElement.remove();

    //  Stop all local media tracks before closing
    this.localMediaStream?.getTracks().forEach((track) => track.stop());
    this.peer?.close();
  }

  private async reconnect() {
    if (this.terminated) return;

    console.log("🔁 Reconnecting Whisper...");
    this.pendingIceCandidates = [];

    await this.connect(); // optionally reuse `connect()` logic
  }

  onTrack = (event: RTCTrackEvent) => {
    console.log(" Remote Audio Track Received:", event.track);

    if (event.track.kind === "audio") {
      this.remoteAudioTrack = event.track; //  Store the track reference
      this.remoteMediaStream.addTrack(event.track); // Add track to stream
      console.log("Remote audio track added to media stream", event.track);
    }

    console.log("Remote Audio Tracks:", this.remoteMediaStream.getAudioTracks());
  };
  /** Handles ICE Candidate */
  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
      if (event.candidate) {
        console.log(`🔷 [${this.identity}] ICE Candidate Found:`, event.candidate);
        this.iceCandidateSubject.next(event.candidate);
      } else {
        console.log(`🔷 [${this.identity}] ICE Gathering Complete`);
      }
    };

  private onIceConnectionStateChange = () => {
    if (!this.peer) {
      console.warn(" RTCPeerConnection is undefined!");
      return;
    }

    console.log(" ICE Connection State:", this.peer.iceConnectionState);

    if (this.peer.iceConnectionState === "failed") {
      console.error(" ICE Negotiation Failed. Restarting ICE...");
      this.peer.restartIce();
    }
  };
}
