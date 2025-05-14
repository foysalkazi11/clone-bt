import { Subject } from "rxjs";
import { RefObject } from "react";
import { Sleep } from "@av-meetup-react/utility";

export class AVWhisperParticipant {
  private localIceCandidate: RTCIceCandidate[] = [];
  readonly iceCandidatesSubject: Subject<RTCIceCandidate[]> = new Subject();
  private terminated: boolean = false;
  public peer?: RTCPeerConnection;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];

  private readonly audioElement: HTMLAudioElement;
  private readonly remoteMediaStream: MediaStream;
  private localMediaStream?: MediaStream;
  public dataChannel?: RTCDataChannel;

  constructor(
    public readonly identity: string,
    private readonly container: RefObject<HTMLDivElement>,
  ) {
    this.remoteMediaStream = new MediaStream();
    this.audioElement = document.createElement("audio");

    this.audioElement.id = `whisper-audio-${identity}`;
    // this.audioElement.srcObject = this.remoteMediaStream;
    this.audioElement.autoplay = true; //  Ensure remote audio auto-plays
    this.audioElement.controls = true;
    // this.audioElement.style.display = "none";
    this.audioElement.muted = false;

    this.container.current?.append(this.audioElement);
    console.log(
      ` Audio element created for participant: ${this.identity}`,
      this.container.current,
    );
  }

  connect = async () => {
    console.log(`🔹 Connecting Whisper Participant: ${this.identity}`);

    if (this.peer) {
      console.log(" Closing previous peer connection...");
      this.peer.close();
    }

    this.peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    console.log(" Created RTCPeerConnection");

    //  Store peer connection in state
    this.peer.addTransceiver("audio", { direction: "sendrecv" });
    //  Handle ICE Candidate Events
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    this.peer.addEventListener("track", this.onTrack);
    this.peer.addEventListener(
      "icegatheringstatechange",
      this.onIceGatheringStateChange,
    );
    this.peer.addEventListener(
      "connectionstatechange",
      this.onIceConnectionStateChange,
    );

    // Create and store DataChannel for Messaging
    this.dataChannel = this.peer.createDataChannel("messaging");
    this.dataChannel.addEventListener("message", console.log);
    this.setupDataChannel(this.dataChannel);
    this.peer.ondatachannel = (event) => {
      console.log(" Received DataChannel:", event.channel);
      this.dataChannel = event.channel;
      this.setupDataChannel(this.dataChannel);
    };
    console.log("create datachannel");
    await Sleep.seconds(2);
  };

  public addLocalTracksToPeerConnection = async () => {
    console.log("Adding local tracks to peer connection");
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    console.log("Adding local tracks to peer connection", stream);
    stream.getTracks().forEach((track) => {
      track.enabled = true;
      this.peer?.addTrack(track, stream);
    });
    this.localMediaStream = stream;
    console.log("Added local tracks to peer connection", this.localMediaStream);
  };

  /** Clears previous remote tracks */
  private clearRemoteTracks = () => {
    this.remoteMediaStream.getTracks().forEach((track) => {
      this.remoteMediaStream.removeTrack(track);
    });
  };

  private setupDataChannel = (dataChannel: RTCDataChannel) => {
    dataChannel.onclose = () => {
      console.log(" DataChannel is Closed!");
    };

    dataChannel.onmessage = (event) => {
      console.log(" Received Message on DataChannel:", event.data); //  Must appear in logs
    };

    dataChannel.onopen = () => {
      console.log(" DataChannel is Open for Messaging!");
    };
  };

  createOffer = async (options?: RTCOfferOptions) => {
    try {
      const offer = await this.peer?.createOffer(options);
      if (offer) {
        await this.peer?.setLocalDescription(offer);
      }
      return offer;
    } catch (error) {
      console.error("Error creating SDP Offer:", error);
      return;
    }
  };

  addOffer = async (offer: RTCSessionDescriptionInit) => {
    try {
      await this.peer?.setRemoteDescription(new RTCSessionDescription(offer));
      //  Process pending ICE candidates
      this.pendingIceCandidates.forEach((candidate) => {
        console.log("🔹 Adding Pending ICE Candidate:", candidate);
        this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      });
      this.pendingIceCandidates = [];
    } catch (e) {
      return;
    }
  };

  createAnswer = async (options?: RTCAnswerOptions) => {
    try {
      const answer = await this.peer?.createAnswer(options);
      if (answer) {
        await this.peer?.setLocalDescription(answer);
      }
      return answer;
    } catch (e) {
      return;
    }
  };

  /** Handles SDP Answer */
  addAnswer = async (answer: RTCSessionDescriptionInit) => {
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
      if (
        this.peer?.iceGatheringState === "complete" &&
        this.localIceCandidate.length > 0
      ) {
        this.iceCandidatesSubject.next(this.localIceCandidate);
        this.localIceCandidate = [];
      }
    } catch (error) {
      console.error(" Failed to set remote SDP Answer:", error);
      setTimeout(() => this.reconnect(), 100);
    }
  };

  addIceCandidate = async (candidate: RTCIceCandidateInit) => {
    console.log(" Received ICE Candidate:", candidate);
    if (this.peer?.remoteDescription) {
      await this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
      console.log(" ICE Candidate Added:", candidate);
    } else {
      console.warn(
        " Storing ICE Candidate (Peer not connected yet):",
        candidate,
      );
      this.pendingIceCandidates.push(candidate);
    }
  };

  mute = () => {
    console.log(" Muting Whisper...");

    //  Mute the local microphone (disable audio track)
    this.localMediaStream?.getAudioTracks().forEach((track) => {
      track.enabled = false;
    });
    const audioTrack = this.localMediaStream?.getAudioTracks()[0];

    //  Mute the remote audio track if available
    if (audioTrack) {
      audioTrack.enabled = false;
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
  };

  /**  Unmute the whisper audio */
  unmute = () => {
    console.log(" Unmuting Whisper...");
    this.localMediaStream
      ?.getAudioTracks()
      .forEach((track) => (track.enabled = true));

    const audioTrack = this.localMediaStream?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = true;
      console.log(" Unmuted remote audio track.", audioTrack);
    } else {
      console.warn(" No remote audio track found to unmute.");
    }

    //  Check if the audio element exists and has a track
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
  };

  /** Closes the connection */
  close = () => {
    console.log(` Closing Whisper for ${this.identity}`);
    this.terminated = true;
    this.iceCandidatesSubject.complete();
    this.audioElement.remove();

    //  Stop all local media tracks before closing
    this.localMediaStream?.getTracks().forEach((track) => track.stop());
    this.peer?.close();
  };

  private reconnect = async () => {
    if (this.terminated) return;

    console.log("🔁 Reconnecting Whisper...");
    this.pendingIceCandidates = [];

    await this.connect(); // optionally reuse `connect()` logic
  };

  onTrack = (event: RTCTrackEvent) => {
    console.log(" Remote Audio Track Received:", event.track);

    this.remoteMediaStream.addTrack(event.track); // Add track to stream
    this.audioElement.srcObject = this.remoteMediaStream;

    if (event.track.kind === "audio") {
      this.remoteMediaStream.addTrack(event.track); // Add track to stream
      console.log("Remote audio track added to media stream", event.track);
    }

    console.log(
      "Remote Audio Tracks:",
      this.remoteMediaStream.getAudioTracks(),
    );
  };
  /** Handles ICE Candidate */
  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate) {
      console.log(
        `🔷 [${this.identity}] ICE Candidate Found:`,
        event.candidate,
      );
      this.localIceCandidate.push(event.candidate);
    } else {
      console.log(`🔷 [${this.identity}] ICE Gathering Complete`);
    }
  };

  private onIceGatheringStateChange = () => {
    if (!this.peer) return;
    const state = this.peer.iceGatheringState;
    if (
      state === "complete" &&
      this.peer.remoteDescription &&
      this.localIceCandidate.length > 0
    ) {
      this.iceCandidatesSubject.next(this.localIceCandidate);
      this.localIceCandidate = [];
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
