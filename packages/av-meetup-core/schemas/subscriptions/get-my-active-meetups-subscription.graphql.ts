import { gql } from "@apollo/client/core";
import { AVMeetup, MyActiveMeetupResponse } from "../../types";
import { GET_MY_ACTIVE_MEETUPS_GQL_SCHEMA } from "@av-meetup-core/schemas/general";

export const GET_MY_ACTIVE_MEETUPS_SUBSCRIPTION = gql`
  subscription GetMyActiveMeetupsSubscription(
    $userId: String
    $emailId: String
  ) {
    myActiveMeetupsUpdated(data: { userId: $userId, emailId: $emailId }) {
      ${GET_MY_ACTIVE_MEETUPS_GQL_SCHEMA}
    }
  }
`;

export interface GetMyActiveMeetupsSubscriptionResponse {
  myActiveMeetupsUpdated: MyActiveMeetupResponse[];
}
export interface GetMyActiveMeetupsSubscriptionVariables {
  userId: string;
  emailId: string;
}
