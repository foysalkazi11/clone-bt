import { gql } from "@type";

export const GET_ADMIN_ID = gql(`
  query GetAdminId($input: AdminChatReferenceContext!) {
    getAdminChatReference(input: $input)
  }
`);

export const SEND_JOIN_REQUEST = gql(`
  mutation JoinSpaceRequest($input: RequestAccessInput!) {
    requestSpaceAccess(input: $input)
  }
`);

export const ACCEPT_JOIN_REQUEST = gql(`
  mutation AcceptRequestAccess($inviteId: String!) {
    acceptRequestAccess(inviteId: $inviteId)
  }
`);

export const CANCEL_JOIN_REQUEST = gql(`
  mutation CancelRequestSpaceAccess($inviteId: String!) {
    cancelRequestSpaceAccess(inviteId: $inviteId)
  }
`);
