import { gql } from "@type/gql";

export const EDIT_TENANT = gql(`
  mutation EditATenant($input: EditTenant!) {
    editATenant(input: $input) {
      _id
    }
  }
`);
