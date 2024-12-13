/* eslint-disable */
import * as types from "./graphql";
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 */
const documents = {
  "\n  fragment FeedMessage on Message {\n    _id\n    content\n    createdAt\n    images {\n      hash\n      url\n    }\n    ownerEmail\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    space {\n      _id\n      name\n    }\n  }\n":
    types.FeedMessageFragmentDoc,
  "\n  query GetGlobalFeed($nextToken: String!) {\n    listMessagesForAllSpace(limit: 25, nextToken: $nextToken) {\n      items {\n        ...FeedMessage\n      }\n      nextToken\n    }\n  }\n":
    types.GetGlobalFeedDocument,
  "\n  subscription SubscribeGloablFeed {\n    onCreateMessageByAllSpace {\n      ...FeedMessage\n    }\n  }\n":
    types.SubscribeGloablFeedDocument,
  "\n  fragment RoomMessage on Message {\n    _id\n    content\n    createdAt\n    ownerEmail\n    spaceId\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n":
    types.RoomMessageFragmentDoc,
  "\n  query GetRoomThreads($roomId: ID!, $spaceId: ID!, $nextToken: String!) {\n    listMessagesForRoom(limit: 12, roomId: $roomId, spaceId: $spaceId, nextToken: $nextToken) {\n      nextToken\n      room {\n        name\n        _id\n      }\n      space {\n        _id\n        name\n      }\n      items {\n        ...RoomMessage\n      }\n    }\n  }\n":
    types.GetRoomThreadsDocument,
  "\n  mutation PostRoomFeed($spaceId: ID!, $message: String!, $email: String!, $roomId: ID!) {\n    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, roomId: $roomId }) {\n      ...RoomMessage\n    }\n  }\n":
    types.PostRoomFeedDocument,
  "\n  fragment Message on Message {\n    _id\n    content\n    createdAt\n    ownerEmail\n    spaceId\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n":
    types.MessageFragmentDoc,
  "\n  query GetSpaceMessages($spaceId: ID!, $nextToken: String!) {\n    listMessagesForSpace(limit: 25, spaceId: $spaceId, nextToken: $nextToken) {\n      items {\n        ...Message\n      }\n      nextToken\n    }\n  }\n":
    types.GetSpaceMessagesDocument,
  "\n  subscription OnMessagePost($spaceId: ID!) {\n    onCreateMessageBySpaceId(spaceId: $spaceId) {\n      ...Message\n    }\n  }\n":
    types.OnMessagePostDocument,
  "\n  mutation PostFeed($spaceId: ID!, $message: String!, $email: String!, $images: [ImageInput]) {\n    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, images: $images }) {\n      ...Message\n    }\n  }\n":
    types.PostFeedDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment FeedMessage on Message {\n    _id\n    content\n    createdAt\n    images {\n      hash\n      url\n    }\n    ownerEmail\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    space {\n      _id\n      name\n    }\n  }\n",
): (typeof documents)["\n  fragment FeedMessage on Message {\n    _id\n    content\n    createdAt\n    images {\n      hash\n      url\n    }\n    ownerEmail\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    space {\n      _id\n      name\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetGlobalFeed($nextToken: String!) {\n    listMessagesForAllSpace(limit: 25, nextToken: $nextToken) {\n      items {\n        ...FeedMessage\n      }\n      nextToken\n    }\n  }\n",
): (typeof documents)["\n  query GetGlobalFeed($nextToken: String!) {\n    listMessagesForAllSpace(limit: 25, nextToken: $nextToken) {\n      items {\n        ...FeedMessage\n      }\n      nextToken\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription SubscribeGloablFeed {\n    onCreateMessageByAllSpace {\n      ...FeedMessage\n    }\n  }\n",
): (typeof documents)["\n  subscription SubscribeGloablFeed {\n    onCreateMessageByAllSpace {\n      ...FeedMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment RoomMessage on Message {\n    _id\n    content\n    createdAt\n    ownerEmail\n    spaceId\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n",
): (typeof documents)["\n  fragment RoomMessage on Message {\n    _id\n    content\n    createdAt\n    ownerEmail\n    spaceId\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetRoomThreads($roomId: ID!, $spaceId: ID!, $nextToken: String!) {\n    listMessagesForRoom(limit: 12, roomId: $roomId, spaceId: $spaceId, nextToken: $nextToken) {\n      nextToken\n      room {\n        name\n        _id\n      }\n      space {\n        _id\n        name\n      }\n      items {\n        ...RoomMessage\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetRoomThreads($roomId: ID!, $spaceId: ID!, $nextToken: String!) {\n    listMessagesForRoom(limit: 12, roomId: $roomId, spaceId: $spaceId, nextToken: $nextToken) {\n      nextToken\n      room {\n        name\n        _id\n      }\n      space {\n        _id\n        name\n      }\n      items {\n        ...RoomMessage\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation PostRoomFeed($spaceId: ID!, $message: String!, $email: String!, $roomId: ID!) {\n    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, roomId: $roomId }) {\n      ...RoomMessage\n    }\n  }\n",
): (typeof documents)["\n  mutation PostRoomFeed($spaceId: ID!, $message: String!, $email: String!, $roomId: ID!) {\n    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, roomId: $roomId }) {\n      ...RoomMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Message on Message {\n    _id\n    content\n    createdAt\n    ownerEmail\n    spaceId\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n",
): (typeof documents)["\n  fragment Message on Message {\n    _id\n    content\n    createdAt\n    ownerEmail\n    spaceId\n    owner {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceMessages($spaceId: ID!, $nextToken: String!) {\n    listMessagesForSpace(limit: 25, spaceId: $spaceId, nextToken: $nextToken) {\n      items {\n        ...Message\n      }\n      nextToken\n    }\n  }\n",
): (typeof documents)["\n  query GetSpaceMessages($spaceId: ID!, $nextToken: String!) {\n    listMessagesForSpace(limit: 25, spaceId: $spaceId, nextToken: $nextToken) {\n      items {\n        ...Message\n      }\n      nextToken\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnMessagePost($spaceId: ID!) {\n    onCreateMessageBySpaceId(spaceId: $spaceId) {\n      ...Message\n    }\n  }\n",
): (typeof documents)["\n  subscription OnMessagePost($spaceId: ID!) {\n    onCreateMessageBySpaceId(spaceId: $spaceId) {\n      ...Message\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation PostFeed($spaceId: ID!, $message: String!, $email: String!, $images: [ImageInput]) {\n    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, images: $images }) {\n      ...Message\n    }\n  }\n",
): (typeof documents)["\n  mutation PostFeed($spaceId: ID!, $message: String!, $email: String!, $images: [ImageInput]) {\n    createMessage(input: { content: $message, ownerEmail: $email, spaceId: $spaceId, images: $images }) {\n      ...Message\n    }\n  }\n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
  TDocumentNode extends DocumentNode<infer TType, any> ? TType : never;
