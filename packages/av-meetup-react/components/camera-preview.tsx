"use client";

import { useMeetup, usePreview } from "../contexts";
import { type HTMLProps, useMemo } from "react";
import { Track } from "livekit-client";
import { VideoTrackView } from "./video-track-view";

type VideoProps = HTMLProps<HTMLVideoElement>;

type Props = Pick<
  VideoProps,
  | "id"
  | "className"
  | "style"
  | "autoPlay"
  | "playsInline"
  | "muted"
  | "width"
  | "height"
  | "onLoad"
>;

export function CameraPreview(props: Props) {
  const { state } = usePreview();

  const localTracks = useMemo(() => {
    return state.localTracks;
  }, [state.localTracks]);

  const cameraTrack = useMemo(() => {
    if (!state.isCameraEnabled) return undefined;
    return localTracks.find((item) => item.kind === Track.Kind.Video);
  }, [localTracks, state.isCameraEnabled]);

  return <VideoTrackView {...props} videoTrack={cameraTrack} />;
}

//  {
//    state.isCameraEnabled && !!cameraTrack && (
//      <VideoTrackView {...props} videoTrack={cameraTrack} />
//    );
//  }
