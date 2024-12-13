'use client';

import { useMeetup, usePreview } from "../contexts";
import { type HTMLProps, useMemo } from 'react';
import { Track } from 'livekit-client';
import { VideoTrackView } from './video-track-view';

type VideoProps = HTMLProps<HTMLVideoElement>;

type Props = Pick<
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
>;

export function CameraPreview(props: Props) {
  const { state } = usePreview();

  const localTracks = useMemo(() => {
    return state.localTracks;
  }, [state.localTracks]);

  const cameraTrack = useMemo(() => {
    return localTracks.find((item) => item.kind === Track.Kind.Video);
  }, [localTracks]);

  return (
    <>
      {state.isCameraEnabled && (
        <VideoTrackView {...props} videoTrack={cameraTrack} />
      )}
    </>
  );
}
