import { gql } from "@type/gql";

export const GET_TENANT = gql(`
  query GetATenantByTenantId($tenantId: String!) {
    getATenantByTenantId(tenantId: $tenantId) {
      tenantName
      tenantId
      description
      logo
      primaryColor
      secondaryColor
      replyToEmail
      banner
    }
  }
`);

export const EDIT_TENANT = gql(`
  mutation EditATenant($input: EditTenant!) {
    editATenant(input: $input) {
      _id
    }
  }
`);
