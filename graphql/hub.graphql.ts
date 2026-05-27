import gql from "graphql-tag";

// Fetches only hubLayout + defaultCenterPanel from HubSettings.
// Kept separate from GET_SPACE_BY_ID (which uses codegen gql) so we can add fields
// without requiring an immediate yarn compile. Apollo merges both into the same
// normalized Space cache entry since they share the same _id.
export const GET_SPACE_HUB_SETTINGS = gql`
  query GetSpaceHubSettings($spaceId: String!) {
    getSpaceById(spaceId: $spaceId) {
      _id
      hubSettingInfo {
        settings {
          defaultCenterPanel
          hubLayout {
            rows {
              id
              blocks {
                id
                type
                viewMode
                style
                span
              }
              ratio
              height
            }
          }
        }
      }
    }
  }
`;

export const SAVE_HUB_LAYOUT = gql`
  mutation SaveHubLayout($spaceId: ID!, $tenantId: ID!, $layout: HubLayoutInput!) {
    saveHubLayout(spaceId: $spaceId, tenantId: $tenantId, layout: $layout) {
      _id
      hubSettingInfo {
        settings {
          defaultCenterPanel
          hubLayout {
            rows {
              id
              blocks {
                id
                type
                viewMode
                style
                span
              }
              ratio
              height
            }
          }
        }
      }
    }
  }
`;
