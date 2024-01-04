import { gql } from "@type/aws/gql";

gql(`
  fragment FeedMessage on Message {
    _id
    content
    createdAt
    images {
      hash
      url
    }
    ownerEmail
    owner {
      displayName
      firstName
      image
      lastName
    }
    space {
      _id
      name
    }
  }
`);

export const GET_GLOBAL_FEED = gql(`
  query GetGlobalFeed($nextToken: String!) {
    listMessagesForAllSpace(limit: 25, nextToken: $nextToken) {
      items {
        ...FeedMessage
      }
      nextToken
    }
  }
`);

export const SUBSCRIBE_GLOBAL_FEED = gql(`
  subscription SubscribeGloablFeed {
    onCreateMessageByAllSpace {
      ...FeedMessage
    }
  }
`);
