'use client';

import { createContext } from 'react';
import { ParticipantState } from '../../types';
import { AVMeetupParticipantRoleType } from '@av-meetup-core/enums';

const defaultState: ParticipantState = {
  isAudioEnabled: false,
  isAudioMuted: false,
  isVideoEnabled: false,
  isVideoMuted: false,
  isScreenShared: false,
  isSpeaking: false,
  userInfo: {
    role: AVMeetupParticipantRoleType.Guest,
    image: '',
    displayName: '',
    title: '',
    firstName: '',
    lastName: '',
    email: '',
  },
};

export interface MeetupParticipantContextInterface {
  state: ParticipantState;
}

export const MeetupParticipantContext =
  createContext<MeetupParticipantContextInterface>({
    state: defaultState,
  });
