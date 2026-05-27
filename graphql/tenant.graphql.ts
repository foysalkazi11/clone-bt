import { gql } from "@type/gql";
import gqlTag from "graphql-tag";

export const CREATE_TENANT = gql(`
  mutation CreateTenant($input: CreateNewTenantInput!) {
    createNewTenant(input: $input) {
      ownerInfo {
        _id
        displayName
        email
        image
        role
      }
    }
  }
`);

export const CREATE_TENANT_USER = gql(`
  mutation CreateNewTenantUser($input: CreateNewTenantUserInput!) {
  createNewTenantUser(input: $input)
}
`);

export const GET_TENANT_INFO = gql(`
  query TenantGlobalInfo($tenantId: String!) {
    getATenantByTenantIdGlobal(tenantId: $tenantId) {
      _id
      tenantId
      tenantName
      description
    }
  }
`);

export const GET_TENANT_META_INFO = gql(`
  query TenantMetaInfo($tenantId: String!) {
  getATenantByTenantIdGlobal(tenantId: $tenantId) {
    tenantName
    description
    logo
  }
}
`);

export const GET_ENTITIES_META_INFO_GLOBAL = gql(`
 query GetEntitiesMetaInfoGlobal($input: GetEntitiesMetaInfoGlobalInput!) {
  getEntitiesMetaInfoGlobal(input: $input) {
      tenantInfo {
      tenantName
      description
        primaryColor
        logo
        hubCover
        banner
      }
    spaceInfo {
      name
      description
      discoveryImage
    }
     roomInfo {
      _id
      slug
      name
      discoveryImage
      description
    }
    meetInfo {
      meetId
      name
      description
      meetupType
    }
  }
}
`);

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
      hubCover
      stripeAccountId
      stripeAccountStatus
      stripeChargesEnabled
      stripePayoutsEnabled
      stripeDetailsSubmitted
      stripeOnboardingComplete
    }
  }
`);

export const GET_TENANT_SUMMARY = gql(`
  query TenantSummary($tenantId: String!) {
    getATenantByTenantId(tenantId: $tenantId) {
      tenantName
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

export const LIST_USER_TENANT_INFO = gql(`
  query ListUserTenantInfo($email: String!) {
  listUserTenantInfo(email: $email) {
    _id
    banner
    description
    lastVisit
    logo
    tenantId
    tenantName
    tenantPackage
    totalMembers
    userRole
  }
}
`);

export const FILTER_USER = gql(`
query FilterUser($input: UserFilterInput!) {
  filterUser(input: $input) {
    users {
      _id
      createdAt
      displayName
      email
      firstName
      image
      lastName
      location
      phoneNumber
      role
      isSupervisor
    }
    total
    dynamicFilterServer
    dynamicFilterClient
  }
}
`);

export const ACCEPT_TENANT_INVITE = gql(`
mutation AcceptTenantInvite($token: String!) {
  acceptTenantInvite(token: $token)
}
`);

export const ACCEPT_SPACE_INVITE = gql(`
mutation AcceptSpaceInvite($token: String!) {
  acceptSpaceInvite(token: $token)
}
`);

export const GET_USERS_FOR_SPACE_INVITE_LIST = gql(`
query getUsersForSpaceInviteList($input: UsersForSpaceInviteListInput!) {
  getUsersForSpaceInviteList(input: $input) {
    _id
    displayName
    email
    firstName
    image
    lastName
    role
  }
}
`);

export const GET_SUPERVISORS_FOR_SPACE_INVITE_LIST = gql(`
query GetSupervisorsForSpaceInviteList($input: UsersForSpaceInviteListInput!) {
  getSupervisorsForSpaceInviteList(input: $input) {
    _id
    displayName
    email
    firstName
    image
    lastName
    role
    isAlreadyIncluded
  }
}
`);
export const REMOVE_SUPERVISORS_FROM_SPACE = gql(`
mutation RemoveSupervisors($input: RemoveSupervisors!) {
  removeSupervisors(input: $input) {
    total
    users {
      _id
      displayName
      email
      firstName
      image
      isSupervisor
      lastName
      phoneNumber
      role
    }
  }
}
`);
export const EDIT_TENANT_THEME = gql(`
  query TenantEditTheme($tenantId: String!) {
    getATenantByTenantIdGlobal(tenantId: $tenantId) {
      _id
    }
  }
`);

// Uses graphql-tag (untyped) — mutation is new and not yet in codegen schema.
// After running `yarn compile` with updated schema, switch to typed gql().
export const DISCONNECT_STRIPE_CONNECT = gqlTag`
  mutation DisconnectStripeConnect {
    disconnectStripeConnect {
      success
    }
  }
`;

export const GET_SPACE_MAP = gql(`
  query SpaceTree {
    getSpaceTree {
      _id
      name
      slug
      spaceType
      membersCount
      hubSettingInfo {
        settings {
          spaceAccess
        }
      }
      children {
        _id
        name
        slug
        membersCount
        hubSettingInfo {
          _id
          settings{
            spaceAccess
          }
        }
      }
    }
  }
`);
