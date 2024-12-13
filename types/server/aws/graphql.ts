/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = {
  [K in keyof T]: T[K];
};
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]?: Maybe<T[SubKey]>;
};
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & {
  [SubKey in K]: Maybe<T[SubKey]>;
};
export type MakeEmpty<
  T extends { [key: string]: unknown },
  K extends keyof T,
> = { [_ in K]?: never };
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends " $fragmentName" | "__typename" ? T[P] : never;
    };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
};

export type ICommonMessage = {
  _id?: Maybe<Scalars["ID"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  images?: Maybe<Array<Maybe<Image>>>;
  owner?: Maybe<OwnerProfile>;
  ownerEmail?: Maybe<Scalars["String"]["output"]>;
  spaceId?: Maybe<Scalars["ID"]["output"]>;
};

export type Image = {
  __typename?: "Image";
  hash?: Maybe<Scalars["String"]["output"]>;
  url?: Maybe<Scalars["String"]["output"]>;
};

export type ImageInput = {
  hash?: InputMaybe<Scalars["String"]["input"]>;
  url?: InputMaybe<Scalars["String"]["input"]>;
};

export type Message = ICommonMessage & {
  __typename?: "Message";
  _id?: Maybe<Scalars["ID"]["output"]>;
  content?: Maybe<Scalars["String"]["output"]>;
  createdAt?: Maybe<Scalars["String"]["output"]>;
  images?: Maybe<Array<Maybe<Image>>>;
  owner?: Maybe<OwnerProfile>;
  ownerEmail?: Maybe<Scalars["String"]["output"]>;
  room?: Maybe<Room>;
  roomId?: Maybe<Scalars["ID"]["output"]>;
  space?: Maybe<Space>;
  spaceId?: Maybe<Scalars["ID"]["output"]>;
};

export type MessageConnection = {
  __typename?: "MessageConnection";
  items?: Maybe<Array<Maybe<Message>>>;
  nextToken?: Maybe<Scalars["String"]["output"]>;
  room?: Maybe<Room>;
  space?: Maybe<Space>;
};

export type MessageInput = {
  content: Scalars["String"]["input"];
  createdAt?: InputMaybe<Scalars["String"]["input"]>;
  images?: InputMaybe<Array<InputMaybe<ImageInput>>>;
  ownerEmail: Scalars["String"]["input"];
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  spaceId: Scalars["ID"]["input"];
};

/**
 *   type MessageConnectionSpace {
 *    space: Space
 *    items: [SpaceMessage]
 *    nextToken: String
 *  }
 *  type MessageConnectionRoom {
 *    space: Space
 *    room: Room
 *    items: [RoomMessage]
 *    nextToken: String
 *  }
 */
export enum ModelSortDirection {
  Asc = "ASC",
  Desc = "DESC",
}

export type Mutation = {
  __typename?: "Mutation";
  /**   dynamo lambda resolver */
  createMessage?: Maybe<Message>;
  deleteMessagesBySpaceId?: Maybe<Scalars["Boolean"]["output"]>;
};

export type MutationCreateMessageArgs = {
  input?: InputMaybe<MessageInput>;
};

export type MutationDeleteMessagesBySpaceIdArgs = {
  spaceId: Scalars["ID"]["input"];
};

export type OwnerProfile = {
  __typename?: "OwnerProfile";
  displayName?: Maybe<Scalars["String"]["output"]>;
  firstName?: Maybe<Scalars["String"]["output"]>;
  image?: Maybe<Scalars["String"]["output"]>;
  lastName?: Maybe<Scalars["String"]["output"]>;
};

export type Query = {
  __typename?: "Query";
  /**   mongodb lambda resolver */
  getSpace?: Maybe<Space>;
  /**   dynamodb lambda resolver */
  listMessagesForAllSpace?: Maybe<MessageConnection>;
  listMessagesForRoom?: Maybe<MessageConnection>;
  listMessagesForSpace?: Maybe<MessageConnection>;
  listSpaces?: Maybe<Array<Maybe<Space>>>;
};

export type QueryGetSpaceArgs = {
  id?: InputMaybe<Scalars["ID"]["input"]>;
};

export type QueryListMessagesForAllSpaceArgs = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
};

export type QueryListMessagesForRoomArgs = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  roomId: Scalars["ID"]["input"];
  spaceId: Scalars["ID"]["input"];
};

export type QueryListMessagesForSpaceArgs = {
  limit: Scalars["Int"]["input"];
  nextToken?: InputMaybe<Scalars["String"]["input"]>;
  spaceId: Scalars["ID"]["input"];
};

export type QueryListSpacesArgs = {
  limit?: InputMaybe<Scalars["Int"]["input"]>;
};

export type Room = {
  __typename?: "Room";
  _id?: Maybe<Scalars["ID"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type Space = {
  __typename?: "Space";
  _id?: Maybe<Scalars["ID"]["output"]>;
  name?: Maybe<Scalars["String"]["output"]>;
};

export type Subscription = {
  __typename?: "Subscription";
  /**   dynamo lambda resolver */
  onCreateMessageByAllSpace?: Maybe<Message>;
  onCreateMessageByRoom?: Maybe<Message>;
  onCreateMessageBySpaceId?: Maybe<Message>;
};

export type SubscriptionOnCreateMessageByRoomArgs = {
  roomId?: InputMaybe<Scalars["ID"]["input"]>;
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type SubscriptionOnCreateMessageBySpaceIdArgs = {
  spaceId?: InputMaybe<Scalars["ID"]["input"]>;
};

export type FeedMessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  content?: string | null;
  createdAt?: string | null;
  ownerEmail?: string | null;
  images?: Array<{
    __typename?: "Image";
    hash?: string | null;
    url?: string | null;
  } | null> | null;
  owner?: {
    __typename?: "OwnerProfile";
    displayName?: string | null;
    firstName?: string | null;
    image?: string | null;
    lastName?: string | null;
  } | null;
  space?: {
    __typename?: "Space";
    _id?: string | null;
    name?: string | null;
  } | null;
};

export type GetGlobalFeedQueryVariables = Exact<{
  nextToken: Scalars["String"]["input"];
}>;

export type GetGlobalFeedQuery = {
  __typename?: "Query";
  listMessagesForAllSpace?: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    items?: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: string | null;
      ownerEmail?: string | null;
      images?: Array<{
        __typename?: "Image";
        hash?: string | null;
        url?: string | null;
      } | null> | null;
      owner?: {
        __typename?: "OwnerProfile";
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      } | null;
      space?: {
        __typename?: "Space";
        _id?: string | null;
        name?: string | null;
      } | null;
    } | null> | null;
  } | null;
};

export type SubscribeGloablFeedSubscriptionVariables = Exact<{
  [key: string]: never;
}>;

export type SubscribeGloablFeedSubscription = {
  __typename?: "Subscription";
  onCreateMessageByAllSpace?: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: string | null;
    ownerEmail?: string | null;
    images?: Array<{
      __typename?: "Image";
      hash?: string | null;
      url?: string | null;
    } | null> | null;
    owner?: {
      __typename?: "OwnerProfile";
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    } | null;
    space?: {
      __typename?: "Space";
      _id?: string | null;
      name?: string | null;
    } | null;
  } | null;
};

export type RoomMessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  content?: string | null;
  createdAt?: string | null;
  ownerEmail?: string | null;
  spaceId?: string | null;
  owner?: {
    __typename?: "OwnerProfile";
    displayName?: string | null;
    firstName?: string | null;
    image?: string | null;
    lastName?: string | null;
  } | null;
  images?: Array<{
    __typename?: "Image";
    hash?: string | null;
    url?: string | null;
  } | null> | null;
};

export type GetRoomThreadsQueryVariables = Exact<{
  roomId: Scalars["ID"]["input"];
  spaceId: Scalars["ID"]["input"];
  nextToken: Scalars["String"]["input"];
}>;

export type GetRoomThreadsQuery = {
  __typename?: "Query";
  listMessagesForRoom?: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    room?: {
      __typename?: "Room";
      name?: string | null;
      _id?: string | null;
    } | null;
    space?: {
      __typename?: "Space";
      _id?: string | null;
      name?: string | null;
    } | null;
    items?: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: string | null;
      ownerEmail?: string | null;
      spaceId?: string | null;
      owner?: {
        __typename?: "OwnerProfile";
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      } | null;
      images?: Array<{
        __typename?: "Image";
        hash?: string | null;
        url?: string | null;
      } | null> | null;
    } | null> | null;
  } | null;
};

export type PostRoomFeedMutationVariables = Exact<{
  spaceId: Scalars["ID"]["input"];
  message: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  roomId: Scalars["ID"]["input"];
}>;

export type PostRoomFeedMutation = {
  __typename?: "Mutation";
  createMessage?: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: string | null;
    ownerEmail?: string | null;
    spaceId?: string | null;
    owner?: {
      __typename?: "OwnerProfile";
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    } | null;
    images?: Array<{
      __typename?: "Image";
      hash?: string | null;
      url?: string | null;
    } | null> | null;
  } | null;
};

export type MessageFragment = {
  __typename?: "Message";
  _id?: string | null;
  content?: string | null;
  createdAt?: string | null;
  ownerEmail?: string | null;
  spaceId?: string | null;
  owner?: {
    __typename?: "OwnerProfile";
    displayName?: string | null;
    firstName?: string | null;
    image?: string | null;
    lastName?: string | null;
  } | null;
  images?: Array<{
    __typename?: "Image";
    hash?: string | null;
    url?: string | null;
  } | null> | null;
};

export type GetSpaceMessagesQueryVariables = Exact<{
  spaceId: Scalars["ID"]["input"];
  nextToken: Scalars["String"]["input"];
}>;

export type GetSpaceMessagesQuery = {
  __typename?: "Query";
  listMessagesForSpace?: {
    __typename?: "MessageConnection";
    nextToken?: string | null;
    items?: Array<{
      __typename?: "Message";
      _id?: string | null;
      content?: string | null;
      createdAt?: string | null;
      ownerEmail?: string | null;
      spaceId?: string | null;
      owner?: {
        __typename?: "OwnerProfile";
        displayName?: string | null;
        firstName?: string | null;
        image?: string | null;
        lastName?: string | null;
      } | null;
      images?: Array<{
        __typename?: "Image";
        hash?: string | null;
        url?: string | null;
      } | null> | null;
    } | null> | null;
  } | null;
};

export type OnMessagePostSubscriptionVariables = Exact<{
  spaceId: Scalars["ID"]["input"];
}>;

export type OnMessagePostSubscription = {
  __typename?: "Subscription";
  onCreateMessageBySpaceId?: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: string | null;
    ownerEmail?: string | null;
    spaceId?: string | null;
    owner?: {
      __typename?: "OwnerProfile";
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    } | null;
    images?: Array<{
      __typename?: "Image";
      hash?: string | null;
      url?: string | null;
    } | null> | null;
  } | null;
};

export type PostFeedMutationVariables = Exact<{
  spaceId: Scalars["ID"]["input"];
  message: Scalars["String"]["input"];
  email: Scalars["String"]["input"];
  images?: InputMaybe<Array<InputMaybe<ImageInput>> | InputMaybe<ImageInput>>;
}>;

export type PostFeedMutation = {
  __typename?: "Mutation";
  createMessage?: {
    __typename?: "Message";
    _id?: string | null;
    content?: string | null;
    createdAt?: string | null;
    ownerEmail?: string | null;
    spaceId?: string | null;
    owner?: {
      __typename?: "OwnerProfile";
      displayName?: string | null;
      firstName?: string | null;
      image?: string | null;
      lastName?: string | null;
    } | null;
    images?: Array<{
      __typename?: "Image";
      hash?: string | null;
      url?: string | null;
    } | null> | null;
  } | null;
};

export const FeedMessageFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FeedMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "space" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<FeedMessageFragment, unknown>;
export const RoomMessageFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoomMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<RoomMessageFragment, unknown>;
export const MessageFragmentDoc = {
  kind: "Document",
  definitions: [
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<MessageFragment, unknown>;
export const GetGlobalFeedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetGlobalFeed" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMessagesForAllSpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "IntValue", value: "25" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "nextToken" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "nextToken" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "FeedMessage" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FeedMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "space" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetGlobalFeedQuery, GetGlobalFeedQueryVariables>;
export const SubscribeGloablFeedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "SubscribeGloablFeed" },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateMessageByAllSpace" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "FeedMessage" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "FeedMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "space" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "_id" } },
                { kind: "Field", name: { kind: "Name", value: "name" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  SubscribeGloablFeedSubscription,
  SubscribeGloablFeedSubscriptionVariables
>;
export const GetRoomThreadsDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetRoomThreads" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "roomId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMessagesForRoom" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "IntValue", value: "12" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "roomId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "roomId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "nextToken" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "nextToken" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "room" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "space" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      { kind: "Field", name: { kind: "Name", value: "_id" } },
                      { kind: "Field", name: { kind: "Name", value: "name" } },
                    ],
                  },
                },
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "RoomMessage" },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoomMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<GetRoomThreadsQuery, GetRoomThreadsQueryVariables>;
export const PostRoomFeedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "PostRoomFeed" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "message" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "email" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "roomId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "content" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "message" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "ownerEmail" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "email" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "spaceId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "spaceId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "roomId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "roomId" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "RoomMessage" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "RoomMessage" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  PostRoomFeedMutation,
  PostRoomFeedMutationVariables
>;
export const GetSpaceMessagesDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "query",
      name: { kind: "Name", value: "GetSpaceMessages" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "nextToken" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "listMessagesForSpace" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "limit" },
                value: { kind: "IntValue", value: "25" },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
              {
                kind: "Argument",
                name: { kind: "Name", value: "nextToken" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "nextToken" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "Field",
                  name: { kind: "Name", value: "items" },
                  selectionSet: {
                    kind: "SelectionSet",
                    selections: [
                      {
                        kind: "FragmentSpread",
                        name: { kind: "Name", value: "Message" },
                      },
                    ],
                  },
                },
                { kind: "Field", name: { kind: "Name", value: "nextToken" } },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  GetSpaceMessagesQuery,
  GetSpaceMessagesQueryVariables
>;
export const OnMessagePostDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "subscription",
      name: { kind: "Name", value: "OnMessagePost" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "onCreateMessageBySpaceId" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "spaceId" },
                value: {
                  kind: "Variable",
                  name: { kind: "Name", value: "spaceId" },
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Message" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<
  OnMessagePostSubscription,
  OnMessagePostSubscriptionVariables
>;
export const PostFeedDocument = {
  kind: "Document",
  definitions: [
    {
      kind: "OperationDefinition",
      operation: "mutation",
      name: { kind: "Name", value: "PostFeed" },
      variableDefinitions: [
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "spaceId" },
          },
          type: {
            kind: "NonNullType",
            type: { kind: "NamedType", name: { kind: "Name", value: "ID" } },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "message" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "email" },
          },
          type: {
            kind: "NonNullType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "String" },
            },
          },
        },
        {
          kind: "VariableDefinition",
          variable: {
            kind: "Variable",
            name: { kind: "Name", value: "images" },
          },
          type: {
            kind: "ListType",
            type: {
              kind: "NamedType",
              name: { kind: "Name", value: "ImageInput" },
            },
          },
        },
      ],
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          {
            kind: "Field",
            name: { kind: "Name", value: "createMessage" },
            arguments: [
              {
                kind: "Argument",
                name: { kind: "Name", value: "input" },
                value: {
                  kind: "ObjectValue",
                  fields: [
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "content" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "message" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "ownerEmail" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "email" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "spaceId" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "spaceId" },
                      },
                    },
                    {
                      kind: "ObjectField",
                      name: { kind: "Name", value: "images" },
                      value: {
                        kind: "Variable",
                        name: { kind: "Name", value: "images" },
                      },
                    },
                  ],
                },
              },
            ],
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                {
                  kind: "FragmentSpread",
                  name: { kind: "Name", value: "Message" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      kind: "FragmentDefinition",
      name: { kind: "Name", value: "Message" },
      typeCondition: {
        kind: "NamedType",
        name: { kind: "Name", value: "Message" },
      },
      selectionSet: {
        kind: "SelectionSet",
        selections: [
          { kind: "Field", name: { kind: "Name", value: "_id" } },
          { kind: "Field", name: { kind: "Name", value: "content" } },
          { kind: "Field", name: { kind: "Name", value: "createdAt" } },
          { kind: "Field", name: { kind: "Name", value: "ownerEmail" } },
          { kind: "Field", name: { kind: "Name", value: "spaceId" } },
          {
            kind: "Field",
            name: { kind: "Name", value: "owner" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "displayName" } },
                { kind: "Field", name: { kind: "Name", value: "firstName" } },
                { kind: "Field", name: { kind: "Name", value: "image" } },
                { kind: "Field", name: { kind: "Name", value: "lastName" } },
              ],
            },
          },
          {
            kind: "Field",
            name: { kind: "Name", value: "images" },
            selectionSet: {
              kind: "SelectionSet",
              selections: [
                { kind: "Field", name: { kind: "Name", value: "hash" } },
                { kind: "Field", name: { kind: "Name", value: "url" } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PostFeedMutation, PostFeedMutationVariables>;
