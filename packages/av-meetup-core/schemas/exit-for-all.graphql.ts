import { gql } from "@apollo/client/core";

export const EXIT_FOR_ALL = gql(`
  mutation ExitForAll($meetupId: String!) {
    exitForAll(meetupId: $meetupId) {
      message
    }
  }
`);

export interface ExitForAllResponse {
  exitForAll: {
    message: string;
  };
}

export interface ExitForAllVariables {
  meetupId: string;
}
