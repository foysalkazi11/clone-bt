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
  mutation AcceptRequestAccess($input: AcceptRequestAccessInput!) {
    acceptRequestAccess(input: $input)
  }
`);

export const CANCEL_JOIN_REQUEST = gql(`
  mutation CancelRequestSpaceAccess($input: RequestAccessInput!) {
    cancelRequestSpaceAccess(input: $input)
  }
`);
