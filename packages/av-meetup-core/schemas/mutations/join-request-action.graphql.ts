import { gql } from "@apollo/client/core";

export const JOIN_REQUEST_ACTION = gql(`
  mutation JoinRequestAction($id: String!, $spaceId: String!, $action: MeetupGuestRequestActionEnum!) {
    joinRequestAction(id: $id, spaceId: $spaceId, action: $action)
  }
`);

export enum MeetupGuestRequestActionEnum {
  AcceptAll = 'AcceptAll',
  DenyAll = 'DenyAll',
}


export interface JoinRequestActionResponse {
  joinRequestAction: string;
}

export interface JoinRequestActionVariables {
  id: string;
  spaceId: string;
  action: MeetupGuestRequestActionEnum;

}
