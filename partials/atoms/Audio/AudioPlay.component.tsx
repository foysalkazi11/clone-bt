import React, { ForwardedRef, useCallback } from "react";

interface AudioPlayerProps {
  audioRef: ForwardedRef<HTMLAudioElement>;
  src?: string;
}

const AudioPlay: React.FC<AudioPlayerProps> = ({
  audioRef,
  src = "/check-speaker.mp3",
}) => {
  return <audio ref={audioRef} style={{ display: "none" }} src={src} />;
};

export const useAudioController = (
  audioRef: ForwardedRef<HTMLAudioElement>,
) => {
  const checkSpeakerStart = useCallback(() => {
    if (
      audioRef &&
      "current" in audioRef &&
      audioRef.current &&
      audioRef.current.paused
    ) {
      audioRef.current.play();
    }
  }, [audioRef]);

  const checkSpeakerStop = useCallback(() => {
    if (
      audioRef &&
      "current" in audioRef &&
      audioRef.current &&
      audioRef.current.paused
    ) {
      audioRef.current.pause();
    }
  }, [audioRef]);

  return { paly: checkSpeakerStart, pause: checkSpeakerStop };
};

export default AudioPlay;
