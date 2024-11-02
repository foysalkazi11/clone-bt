import { gql } from "@apollo/client/core";
import { AVMeetup, UnpinSpeakerInput } from "@av-meetup-core/types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const UNPIN_SPEAKER = gql(`
  mutation UnpinSpeaker($data: UnpinSpeakerDto!) {
    unpinSpeaker(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface UnpinSpeakerResponse {
  unpinSpeaker: AVMeetup;
}

export interface UnpinSpeakerVariables {
  data: UnpinSpeakerInput;
}
