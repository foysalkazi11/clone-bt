import { useMeetupActions, useMeetupState } from "@av-meetup-react/contexts";
import { useCallback, useEffect, useRef, useState } from "react";
import { WhisperControlActions,DataChannelMessage ,WhisperOfferEvent,WhisperAnswerEvent,WhisperIceCandidateEvent} from "../types"; // Import WhisperControlActions from your types


export function useWhisperControl() {
  const actions = useMeetupActions();
  const state = useMeetupState();

  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isWhisperActive, setIsWhisperActive] = useState(false);

  const peerConnection = useRef<RTCPeerConnection | null>(null);

  // Base64 Encoding Utility
  const base64Encode = useCallback((data: string) => btoa(unescape(encodeURIComponent(data))), []);
  const base64Decode = useCallback((data: string) => decodeURIComponent(escape(atob(data))), []);

  /**
   * 🔹 Start Whisper (Initialize WebRTC & Local Audio)
   */
  const startWhisper = useCallback(async () => {
    try {
      console.log("startWhisper")
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setLocalStream(stream);
      setIsWhisperActive(true);

      peerConnection.current = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
      });

      stream.getTracks().forEach((track) => peerConnection.current?.addTrack(track, stream));

      peerConnection.current.ontrack = (event) => {
        if (event.streams.length > 0) setRemoteStream(event.streams[0]);
      };

      peerConnection.current.onicecandidate = (event) => {
        if (event.candidate) {
          actions.emitDataMessage("whisper-ice", {
            action: WhisperControlActions.IceCandidate,
            candidate: event.candidate,
          });
        }
      };
     // createOffer();
    } catch (error) {
      console.error("❌ Error Starting Whisper:", error);
    }
  }, [actions]);

  /**
   * 🔹 Create Offer & Emit SDP Offer
   */
  const createOffer = useCallback(async () => {

    if (!peerConnection.current) return;
    try {
      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);
      const encodedOffer = base64Encode(JSON.stringify(offer));
      console.log("📨 Whisper Offer Sent:", offer.sdp);
      actions.emitDataMessage("whisper-offer", {
        action: WhisperControlActions.Offer,
        offer: encodedOffer,
      });
      console.log("📨 Whisper Offer Sent:", offer.sdp);
    } catch (error) {
      console.error("❌ Error Creating Offer:", error);
    }
  }, [actions, base64Encode]);

  /**
   * 🔹 Accept Offer & Emit SDP Answer
   */
  const acceptOffer = useCallback(async (encodedOffer: string) => {
    if (!peerConnection.current) return;
    try {
      const offer = JSON.parse(base64Decode(encodedOffer));
      await peerConnection.current.setRemoteDescription(new RTCSessionDescription(offer));

      const answer = await peerConnection.current.createAnswer();
      await peerConnection.current.setLocalDescription(answer);
      const encodedAnswer = base64Encode(JSON.stringify(answer));

      actions.emitDataMessage("whisper-answer", {
        action: WhisperControlActions.Answer,
        answer: encodedAnswer,
      });
      console.log("📨 Whisper Answer Sent:", answer.sdp);
    } catch (error) {
      console.error("❌ Error Accepting Offer:", error);
    }
  }, [actions, base64Encode, base64Decode]);

  /**
   * 🔹 Receive & Set Answer
   */
  const submitAnswer = useCallback(async (encodedAnswer: string) => {
    if (!peerConnection.current) return;
    try {
      const answer = JSON.parse(base64Decode(encodedAnswer));
      await peerConnection.current.setRemoteDescription(new RTCSessionDescription(answer));
      console.log("✅ Whisper Answer Received:", answer.sdp);
    } catch (error) {
      console.error("❌ Error Submitting Answer:", error);
    }
  }, [base64Decode]);

  /**
   * 🔹 Handle ICE Candidates for NAT Traversal
   */
  const addIceCandidate = useCallback(async (candidate: RTCIceCandidateInit) => {
    if (!peerConnection.current) return;
    try {
      await peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
      console.log("✅ ICE Candidate Added:", candidate);
    } catch (error) {
      console.error("❌ Error Adding ICE Candidate:", error);
    }
  }, []);

  /**
   * 🔹 Listen for Incoming Data Messages (Offer, Answer, ICE)
   */
  useEffect(() => {
    if (!state.dataChannel) return; // Ensure dataChannel exists
  
    // Subscribe to Whisper Offer
    const observerOffer = state.dataChannel.on("whisper-offer");
    const subscriptionOffer = observerOffer.subscribe({
      next: (event: DataChannelMessage<WhisperOfferEvent>) => {
        if (event.payload.action === WhisperControlActions.Offer) {
          acceptOffer(event.payload.offer);
        }
      },
    });
  
    // Subscribe to Whisper Answer
    const observerAnswer = state.dataChannel.on("whisper-answer");
    const subscriptionAnswer = observerAnswer.subscribe({
      next: (event: DataChannelMessage<WhisperAnswerEvent>) => {
        if (event.payload.action === WhisperControlActions.Answer) {
          submitAnswer(event.payload.answer);
        }
      },
    });
  
    // Subscribe to Whisper ICE Candidates
    const observerIce = state.dataChannel.on("whisper-ice");
    const subscriptionIce = observerIce.subscribe({
      next: (event: DataChannelMessage<WhisperIceCandidateEvent>) => {
        if (event.payload.action === WhisperControlActions.IceCandidate) {
          addIceCandidate(event.payload.candidate);
        }
      },
    });
  
    return () => {
      subscriptionOffer.unsubscribe();
      subscriptionAnswer.unsubscribe();
      subscriptionIce.unsubscribe();
    };
  }, [state.dataChannel, acceptOffer, submitAnswer, addIceCandidate]);
  
  /**
   * 🔹 End Whisper Session & Clean Up
   */
  const endWhisper = useCallback(() => {
    if (peerConnection.current) {
      peerConnection.current.close();
      peerConnection.current = null;
    }

    localStream?.getTracks().forEach((track) => track.stop());
    remoteStream?.getTracks().forEach((track) => track.stop());

    setLocalStream(null);
    setRemoteStream(null);
    setIsWhisperActive(false);
  }, [localStream, remoteStream]);

  return {
    startWhisper,
    createOffer,
    acceptOffer,
    submitAnswer,
    addIceCandidate,
    endWhisper,
    localStream,
    remoteStream,
    isWhisperActive,
  };
}
