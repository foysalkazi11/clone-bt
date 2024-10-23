'use client'

import { useContext } from 'react';
import { MeetupParticipantContext } from './meetup-participant.context';

export const useMeetupParticipant = () => {
  return useContext(MeetupParticipantContext);
};
