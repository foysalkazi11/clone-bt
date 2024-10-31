import { gql } from '@apollo/client/core';
import { AVMeetup, UnpinSpeakerInput } from '@av-meetup-core/types';

export const UNPIN_SPEAKER = gql(`
  mutation UnpinSpeaker($data: UnpinSpeakerDto!) {
    unpinSpeaker(data: $data) {
      title
    }
  }
`);

export interface UnpinSpeakerResponse {
  unpinSpeaker: AVMeetup;
}

export interface UnpinSpeakerVariables {
  data: UnpinSpeakerInput;
}
