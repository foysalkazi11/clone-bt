import { gql } from "@apollo/client/core";

export const DENY_JOIN_REQUEST = gql(`
  mutation DenyJoinRequest($input: AuthenticateUserDenyDto!) {
    denyJoinRequest(input: $input)
  }
`);

export interface DenyJoinRequestResponse {
  denyJoinRequest: string;
}

export interface AuthenticateUserDenyDto {
  input: {
    meetupId: string;
    spaceId: string;
    session: string;
  };
}
