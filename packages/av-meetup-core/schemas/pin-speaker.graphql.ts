import { gql } from '@apollo/client/core';
import { AVMeetup, PinSpeakerInput } from '@av-meetup-core/types';

export const PIN_SPEAKER = gql(`
  mutation PinSpeaker($data: PinSpeakerDto!) {
    pinSpeaker(data: $data) {
      title
    }
  }
`);

export interface PinSpeakerResponse {
  pinSpeaker: AVMeetup;
}

export interface PinSpeakerVariables {
  data: PinSpeakerInput;
}
