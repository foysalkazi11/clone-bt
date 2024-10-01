import { gql } from "@type/gql";

export const GET_BREADCRUMB = gql(`
  query Breadcrumb($space: String!, $room: String, $meetup: ID, $bRoom: ID) {
    getBreadCrumb(
      input: { space: $space, room: $room, meetUp: $meetup, bRoom: $bRoom }
    ) {
      space {
        name
        slug
        spaceType
      }
      room {
        name
        slug
      }
      meetup {
        slug
        name
      }
      bRoom {
        slug
        name
      }
    }
  }
`);
