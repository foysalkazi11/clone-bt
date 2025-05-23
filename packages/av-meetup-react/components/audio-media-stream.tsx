"use client";

import { AudioTrack, LocalTrack } from "livekit-client";
import { type HTMLProps, useEffect, useRef } from "react";

type AudioProps = HTMLProps<HTMLAudioElement>;

interface Props
  extends Pick<
    AudioProps,
    "id" | "className" | "style" | "autoPlay" | "playsInline" | "muted"
  > {
  audioTrack?: AudioTrack | LocalTrack;
  volume?: number;
}

export function AudioTrackView(props: Props) {
  const ref = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    if (typeof props.volume === "number" && ref.current) {
      ref.current.volume = props.volume;
    }
  }, [props.volume]);

  useEffect(() => {
    if (props.audioTrack && ref.current) {
      // ref.current.srcObject = props.mediaStream; // was not attaching audio steam to ref changed the approach
      props.audioTrack.attach(ref.current); // working with attaching the track with ref.
    } else if (ref.current) {
      ref.current.srcObject = null;
      props.audioTrack?.detach(ref.current);
    }
  }, [props.audioTrack, ref]);

  return (
    <audio
      ref={ref}
      id={props.id}
      autoPlay={props.autoPlay}
      style={props.style}
      className={props.className}
      playsInline={props.playsInline}
      muted={props.muted}
    />
  );
}
