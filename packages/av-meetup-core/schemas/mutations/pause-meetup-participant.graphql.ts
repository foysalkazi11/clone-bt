import { gql } from "@apollo/client/core";
import { AVMeetup, PauseMeetupParticipantInput } from "@av-meetup-core/types";
import { AV_MEETUP_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const PAUSE_MEETUP_PARTICIPANT = gql(`
  mutation PauseMeetupParticipant($data: PauseMeetupParticipantDto!) {
    pauseMeetupParticipant(data: $data) {
      ${AV_MEETUP_GQL_SCHEMA}
    }
  }
`);

export interface PauseMeetupParticipantResponse {
  pauseMeetupParticipant: AVMeetup;
}

export interface PauseMeetupParticipantVariables {
  data: PauseMeetupParticipantInput;
}
