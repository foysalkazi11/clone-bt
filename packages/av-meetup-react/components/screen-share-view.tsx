"use client";

import {
  type CSSProperties,
  type HTMLProps,
  PropsWithChildren,
  type ReactNode,
} from "react";

import { VideoTrackView } from "./video-track-view";
import { useMeetupParticipant } from "../contexts";

type ScreenShareProps = HTMLProps<HTMLVideoElement>;

interface Props
  extends Pick<
    ScreenShareProps,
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
}

export function ScreenShareView(props: PropsWithChildren<Props>) {
  const { state } = useMeetupParticipant();

  return (
    <div
      className={props.containerClassName}
      style={{
        // background: "rgb(19 18 29)",
        ...(props.containerStyle ? props.containerStyle : {}),
      }}
    >
          {/* {!!state.title && (
            <div>
              <span
                style={{
                  background: 'rgba(0, 0, 0, 0.5)',
                  color: 'white',
                  paddingLeft: '5px',
                  paddingRight: '5px',
                  fontSize: '12px',
                  borderRadius: '5px',
                }}
              >
                Screen shared by: {state.title}
              </span>
            </div>
          )} */}
      {state.isScreenShared && (
        <>
          {console.log("✅ Screen is being shared")}

          <VideoTrackView
            key={state.identity || state.participant?.identity}
            videoTrack={state.screenShareTrack}
            id={props.id}
            className={props.className}
            style={{
              ...(props.style ?? {}),
            }}
            autoPlay={props.autoPlay}
            playsInline={props.playsInline}
            width={props.width}
            height={props.height}
            muted={props.muted || state.isLocal}
          />
        </>
      )}

      {!state.isScreenShared && <>{props.noVideoOverlay}</>}
      {props.children}
    </div>
  );
}
