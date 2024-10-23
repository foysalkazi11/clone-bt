'use client';

import { VideoTrack, LocalTrack } from 'livekit-client';
import { type HTMLProps, useEffect, useRef } from 'react';

type VideoProps = HTMLProps<HTMLVideoElement>;

interface Props
  extends Pick<
    VideoProps,
    | 'id'
    | 'className'
    | 'style'
    | 'autoPlay'
    | 'playsInline'
    | 'muted'
    | 'width'
    | 'height'
    | 'onLoad'
  > {
  videoTrack?: VideoTrack | LocalTrack;
}

export function VideoTrackView(props: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (ref.current) {
      if (props.videoTrack) {
        // ref.current.srcObject = props.mediaStream; // not showing video using this appraoch
        props.videoTrack?.attach(ref.current); // changed to this approach to display the video
      } else {
        ref.current.srcObject = null;
      }
    }
  }, [props.videoTrack, ref]);

  return (
    <video
      ref={ref}
      id={props.id}
      className={props.className}
      style={props.style}
      autoPlay={props.autoPlay}
      playsInline={props.playsInline}
      muted={props.muted}
      width={props.width}
      height={props.height}
      onLoad={props.onLoad}
    />
  );
}
