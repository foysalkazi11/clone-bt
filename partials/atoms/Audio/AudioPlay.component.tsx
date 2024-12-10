import React, { ForwardedRef } from "react";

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

export default AudioPlay;
