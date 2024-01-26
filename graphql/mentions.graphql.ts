import { gql } from "@type";

export const GET_MENTIONS = gql(`
  query Mentions($input: MentionsQueryInput) {
    listMentions(input: $input) {
      items {
        _id
        content
        roomInfo {
          _id
          name
        }
        senderInfo {
          _id
          displayName
          image
        }
      }
    }
  }
`);
