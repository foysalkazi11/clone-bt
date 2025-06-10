import { gql } from "@apollo/client/core";

export const ACCEPT_JOIN_REQUEST = gql(`
  mutation AcceptJoinRequest($input: AuthenticateUserAcceptDto!) {
    acceptJoinRequest(input: $input)
  }
`);

export interface AcceptJoinRequestResponse {
  acceptJoinRequest: string;
}

export interface AuthenticateUserAcceptDto {
  input: {
    meetupId: string;
    spaceId: string;
    session: string;
  };
}
