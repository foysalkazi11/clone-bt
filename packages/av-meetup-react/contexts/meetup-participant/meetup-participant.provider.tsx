"use client";

import { PropsWithChildren, useCallback, useEffect } from "react";
import { Participant } from "livekit-client";
import { MeetupParticipantContext } from "./meetup-participant.context";
import { useParticipantState } from "@av-meetup-react/hooks";
import {
  useMeetupService,
  useMeetupState,
  useMeetupSubjects,
} from "@av-meetup-react/contexts";

interface Props {
  participant: Participant;
}

export function MeetupParticipantProvider(props: PropsWithChildren<Props>) {
  const {
    isPinned,
    isPaused,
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

  const state = useMeetupState();
  const service = useMeetupService();
  const subjects = useMeetupSubjects();

  useEffect(() => {
    subjects.updateParticipants.next(isScreenShareEnabled);
  }, [isScreenShareEnabled, subjects]);

  const pinParticipant = useCallback(async () => {
    console.log("checking user Info", userInfo);

    if (userInfo && !userInfo.isPinned && state.room && service) {
      const name = state.room.name;
      const identity = userInfo.id;
      console.log("Pin");
      await service.pinSpeaker({
        room: name,
        speaker: identity,
      });
    }
  }, [userInfo, state.room, service]);

  const unpinParticipant = useCallback(async () => {
    if (userInfo && userInfo.isPinned && state.room && service) {
      const name = state.room.name;
      const identity = userInfo.id;
      console.log("Unpin");
      await service.unpinSpeaker({
        room: name,
        speaker: identity,
      });
    }
  }, [userInfo, state.room, service]);

  return (
    <MeetupParticipantContext.Provider
      value={{
        actions: {
          pinParticipant,
          unpinParticipant,
        },
        state: {
          participant: props.participant,
          title,
          identity,
          isLocal,
          isPaused,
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
