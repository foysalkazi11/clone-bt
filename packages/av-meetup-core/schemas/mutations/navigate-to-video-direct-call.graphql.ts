import { TypedDocumentNode, gql } from "@apollo/client";

export const NAVIGATE_TO_VIDEO_DIRECT_CALL: TypedDocumentNode<
  NavigateToVideoDirectCallResponse,
  NavigateToVideoDirectCallVariables
> = gql(`
  mutation navigateToVideoDirectCall($callId: String!, $userId: String!, $otherUserId: String!) {
    navigateToVideoDirectCall(callId: $callId, userId: $userId, otherUserId: $otherUserId)
  }
`);

export interface NavigateToVideoDirectCallResponse {
  navigateToVideoDirectCall: boolean;
}

export interface NavigateToVideoDirectCallVariables {
  callId: string;
  userId: string;
  otherUserId: string;
}
