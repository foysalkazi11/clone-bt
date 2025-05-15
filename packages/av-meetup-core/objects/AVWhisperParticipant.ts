import { Subject } from "rxjs";
import { RefObject } from "react";
import { Sleep } from "@av-meetup-react/utility";

export class AVWhisperParticipant {
  private localIceCandidate: RTCIceCandidate[] = [];
  readonly iceCandidatesSubject: Subject<RTCIceCandidate[]> = new Subject();
  readonly negotiationNeededSubject: Subject<Event> = new Subject();
  private terminated: boolean = false;
  public peer?: RTCPeerConnection;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];

  public audioElement?: HTMLAudioElement;
  private remoteMediaStream?: MediaStream;
  private localMediaStream?: MediaStream;
  public dataChannel?: RTCDataChannel;
  private senders: RTCRtpSender[] = [];

  constructor(
    public readonly identity: string,
    private readonly container: RefObject<HTMLDivElement>,
  ) {}

  addRemoteAudio(track?: MediaStreamTrack) {
    if (track) {
      this.remoteMediaStream = new MediaStream([track]);
    } else {
      this.remoteMediaStream = undefined;
    }
    if (this.remoteMediaStream) {
      if (this.audioElement) {
        this.audioElement.srcObject = this.remoteMediaStream;
      } else {
        this.audioElement = document.createElement("audio");
        this.audioElement.srcObject = this.remoteMediaStream;
        this.audioElement.id = `whisper-audio-${this.identity}`;
        // this.audioElement.srcObject = this.remoteMediaStream;
        this.audioElement.autoplay = true; //  Ensure remote audio auto-plays
        this.audioElement.controls = true;
        // this.audioElement.style.display = "none";
        this.audioElement.muted = false;
        this.container.current?.append(this.audioElement);
      }
      const audioElement = this.audioElement
        ? this.audioElement
        : document.createElement("audio");
    } else {
      if (this.audioElement) {
        this.container.current?.removeChild(this.audioElement);
        this.audioElement = undefined;
      }
    }
  }

  connect = async () => {
    if (this.peer) {
      this.peer.close();
    }

    this.peer = new RTCPeerConnection({
      iceServers: [
        // {
        //   urls: "turn:relay1.expressturn.com:3480",
        //   username: "ef1Y5HO75UJIFD8DTY",
        //   credential: "8hy0rnSYD5ilDwj2",
        // },
      ],
    });

    this.peer.addTransceiver("audio", { direction: "sendrecv" });
    this.peer.addEventListener("icecandidate", this.onIceCandidate);
    this.peer.addEventListener("track", this.onTrack);
    this.peer.addEventListener("negotiationneeded", this.onNegotiationNeeded);
    this.peer.addEventListener(
      "icegatheringstatechange",
      this.onIceGatheringStateChange,
    );
    this.peer.addEventListener(
      "connectionstatechange",
      this.onIceConnectionStateChange,
    );

    if (this.localMediaStream) {
      this.localMediaStream.getTracks().forEach((track) => {
        track.enabled = true;
        this.peer?.addTrack(track, this.localMediaStream!);
      });
    }

    // Create and store DataChannel for Messaging
    this.dataChannel = this.peer.createDataChannel("messaging");
    this.dataChannel.addEventListener("message", console.log);
    this.setupDataChannel(this.dataChannel);
    this.peer.ondatachannel = (event) => {
      this.dataChannel = event.channel;
      this.setupDataChannel(this.dataChannel);
    };
    await Sleep.seconds(2);
  };

  private onNegotiationNeeded = async (event: Event) => {
    this.negotiationNeededSubject.next(event);
    console.warn("Negotiation Needed", this.peer);
  };

  removeLocalTracksFromPeerConnection = async () => {
    this.senders.forEach((sender) => {
      this.peer?.removeTrack(sender);
      console.log("Track removed: ", sender);
    });
    this.senders = [];
    this.localMediaStream?.getTracks().forEach((track) => track.stop());
    this.localMediaStream = undefined;
    console.log("Local Media Stream Stopped: ", this.localMediaStream);
  };
  addLocalTracksToPeerConnection = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (!stream.getAudioTracks().length) {
      console.warn("No audio tracks found in local stream");
    }

    stream.getTracks().forEach((track) => {
      track.enabled = true;
      const sender = this.peer?.addTrack(track, stream);
      console.log("Track sender: ", sender);
      if (sender) {
        this.senders.push(sender);
      }
    });
    this.localMediaStream = stream;
    console.log("Local Media Stream: ", stream);
  };

  private setupDataChannel = (dataChannel: RTCDataChannel) => {
    dataChannel.onclose = () => {};

    dataChannel.onmessage = (event) => {};

    dataChannel.onopen = () => {};
  };

  createOffer = async (options?: RTCOfferOptions) => {
    try {
      const offer = await this.peer?.createOffer(options);
      if (offer) {
        await this.peer?.setLocalDescription(offer);
      }
      return offer;
    } catch (error) {
      return;
    }
  };

  addOffer = async (offer: RTCSessionDescriptionInit) => {
    try {
      await this.peer?.setRemoteDescription(new RTCSessionDescription(offer));
      //  Process pending ICE candidates
      this.pendingIceCandidates.forEach((candidate) => {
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
    try {
      await this.peer?.setRemoteDescription(new RTCSessionDescription(answer));

      //  Process pending ICE candidates
      this.pendingIceCandidates.forEach((candidate) => {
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
      setTimeout(() => this.reconnect(), 100);
    }
  };

  addIceCandidate = async (candidate: RTCIceCandidateInit) => {
    if (this.peer?.remoteDescription) {
      await this.peer?.addIceCandidate(new RTCIceCandidate(candidate));
    } else {
      console.warn(
        " Storing ICE Candidate (Peer not connected yet):",
        candidate,
      );
      this.pendingIceCandidates.push(candidate);
    }
  };

  /** Closes the connection */
  close = () => {
    this.terminated = true;
    this.iceCandidatesSubject.complete();
    this.audioElement?.remove();

    //  Stop all local media tracks before closing
    this.localMediaStream?.getTracks().forEach((track) => track.stop());
    this.peer?.close();
  };

  private reconnect = async () => {
    if (this.terminated) return;

    console.warn("Reconnecting Whisper again");

    // this.pendingIceCandidates = [];
    //
    // await this.connect(); // optionally reuse `connect()` logic
  };

  onTrack = (event: RTCTrackEvent) => {
    console.log("onTrack: ", event);
    this.addRemoteAudio(event.track);
    for (let stream of event.streams) {
      console.log("remote stream: ", stream);
      console.log("remote stream tracks: ", stream.getTracks());
    }
  };
  /** Handles ICE Candidate */
  private onIceCandidate = (event: RTCPeerConnectionIceEvent) => {
    if (event.candidate) {
      this.localIceCandidate.push(event.candidate);
    } else {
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

    if (this.peer.iceConnectionState === "failed") {
      console.error(" ICE Negotiation Failed. Restarting ICE...");
      this.peer.restartIce();
    }
  };
}
