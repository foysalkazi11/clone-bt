"use client";

import {
  type CSSProperties,
  type HTMLProps,
  PropsWithChildren,
  type ReactNode,
} from "react";

import { AudioTrackView } from "./audio-media-stream";
import { VideoTrackView } from "./video-track-view";
import { useMeetupParticipant, useMeetupState } from "../contexts";

type VideoProps = HTMLProps<HTMLVideoElement>;

interface Props
  extends Pick<
    VideoProps,
    | "id"
    | "className"
    | "style"
    | "autoPlay"
    | "playsInline"
    | "muted"
    | "width"
    | "height"
  > {
  containerStyle?: CSSProperties;
  containerClassName?: string;
  noVideoOverlay?: ReactNode;
  peek?: boolean;
}

export function ParticipantView(props: PropsWithChildren<Props>) {
  const { state } = useMeetupParticipant();
  const meetupState = useMeetupState();

  return (
    <div
      className={props.containerClassName}
      style={{
        ...(props.containerStyle ? props.containerStyle : {}),
      }}
    >
      {!state.isLocal &&
        !props.peek &&
        state.isAudioEnabled &&
        meetupState.isSpeakerEnabled && (
          <AudioTrackView
            audioTrack={state.audioTrack}
            id={props.id}
            style={{ display: "none" }}
            muted={props.muted ?? props.peek ?? false}
            autoPlay={props.autoPlay}
            playsInline={props.playsInline}
          />
        )}
      {state.isVideoEnabled && !state.isVideoMuted && !!state.videoTrack && (
        <VideoTrackView
          videoTrack={state.videoTrack}
          id={props.id}
          className={props.className}
          style={{
            ...(props.style ?? {}),
            ...(state.isLocal ? { transform: "rotateY(180deg)" } : {}),
          }}
          autoPlay={props.autoPlay}
          playsInline={props.playsInline}
          width={props.width}
          height={props.height}
          muted={props.peek ?? (props.muted || state.isLocal)}
        />
      )}

      {(!state.isVideoEnabled || state.isVideoMuted) && (
        <>{props.noVideoOverlay}</>
      )}

      {props.children}
    </div>
  );
}
