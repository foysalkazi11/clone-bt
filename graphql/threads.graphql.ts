import { gql } from "@type/gql";

gql(`
  fragment Message on Message {
    _id: _sk
    content
    createdAt
    senderId
    spaceId
    senderProfile {
      displayName
      firstName
      image
      lastName
    }
    images {
      hash
      url
    }
  }
`);

export const GET_DIRECT_MESSAGES = gql(`
  query DirectMessages($input: UserQueryMessageInput) {
    listMessagesForUser(input: $input) {
      items {
        ...Message
      }
    }
  }
`);
