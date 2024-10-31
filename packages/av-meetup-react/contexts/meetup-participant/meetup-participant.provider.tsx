"use client";

import { PropsWithChildren } from "react";
import { Participant } from "livekit-client";
import { MeetupParticipantContext } from "./meetup-participant.context";
import { useParticipantState } from "@av-meetup-react/hooks";

interface Props {
  participant: Participant;
}

export function MeetupParticipantProvider(props: PropsWithChildren<Props>) {
  const {
    isPinned,
    isLocal,
    isAudioEnabled,
    isVideoEnabled,
    isVideoMuted,
    userInfo,
    isAudioMuted,
    isScreenShareEnabled,
    isSpeaking,
    audioPublication,
    audioTrack,
    videoTrack,
    videoPublication,
    screenShareTrack,
    screenSharePublication,
    title,
    identity,
  } = useParticipantState(props.participant);

  return (
    <MeetupParticipantContext.Provider
      value={{
        state: {
          participant: props.participant,
          title,
          identity,
          isLocal,
          isPinned,
          isSpeaking,
          isVideoMuted,
          isAudioMuted,
          isVideoEnabled,
          isAudioEnabled,
          isScreenShared: isScreenShareEnabled,
          audioTrack,
          videoTrack,
          screenShareTrack,
          audioPublication,
          screenSharePublication,
          videoPublication,
          userInfo,
        },
      }}
    >
      {props.children}
    </MeetupParticipantContext.Provider>
  );
}
