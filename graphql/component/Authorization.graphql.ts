import { gql } from "@type";

export const CANCEL_JOIN_REQUEST = gql(`
  mutation CancelRequestSpaceAccess($input: RequestAccessInput!) {
    cancelRequestSpaceAccess(input: $input)
  }
`);
