import { gql } from "@apollo/client/core";
import { AVMeetup, PinSpeakerInput } from "@av-meetup-core/types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/av-meetup-schema";

export const PIN_SPEAKER = gql(`
  mutation PinSpeaker($data: PinSpeakerDto!) {
    pinSpeaker(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface PinSpeakerResponse {
  pinSpeaker: AVMeetup;
}

export interface PinSpeakerVariables {
  data: PinSpeakerInput;
}
