import { gql } from "@type/gql";

export const GET_BREADCRUMB = gql(`
  query Breadcrumb($space: String!, $room: String, $meetup: ID, $bRoom: ID, $chatId: String) {
    getBreadCrumb(
      input: { space: $space, room: $room, meetUp: $meetup, bRoom: $bRoom, chatId: $chatId }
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
      chatUserName
    }
  }
`);
