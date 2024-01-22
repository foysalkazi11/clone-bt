/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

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
    "\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      _id\n    }\n  }\n": types.CreateArchiveDocument,
    "\n  query GetArchives($spaceId: String!) {\n    getAllSpaceArchives(spaceId: $spaceId) {\n      _id\n      archiveName\n    }\n  }\n": types.GetArchivesDocument,
    "\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      archiveName\n      spaceBlogs {\n        ...Blog\n      }\n    }\n  }\n": types.GetArchiveDocument,
    "\n  fragment Blog on SpaceBlog {\n    _id\n    slug\n    title\n    body\n    description\n    author {\n      displayName\n      image{\n        hash\n        url\n      }\n    }\n  }\n": types.BlogFragmentDoc,
    "\n  mutation CreateBlog(\n    $space: String!\n    $archive: ID!\n    $title: String!\n    $body: String\n    $description: String\n  ) {\n    createNewSpaceBlog(\n      input: {\n        spaceSlug: $space\n        title: $title\n        body: $body\n        description: $description\n        archiveId: $archive\n      }\n    ) {\n      ...Blog\n    }\n  }\n": types.CreateBlogDocument,
    "\n  mutation EditBlog($blog: String!, $archive: String, $data: CreateEditSpaceBlog!) {\n    editASpaceBlog(input: { editId: $blog, archiveId: $archive, editableObject: $data }) {\n      ...Blog\n    }\n  }\n": types.EditBlogDocument,
    "\n  mutation DeleteSpaceBlog($id: ID!) {\n    deleteSpaceBlog(spaceBlogId: $id)\n  }\n": types.DeleteSpaceBlogDocument,
    "\n   query SpaceBlogs($spaceId: String) {\n    getAllSpaceBlogs(spaceId: $spaceId) {\n      ...Blog\n    }\n  }\n": types.SpaceBlogsDocument,
    "\n  query GetASpaceBlogById($spaceBlogId: String!) {\n    getASpaceBlogById(spaceBlogId: $spaceBlogId) {\n      ...Blog\n    }\n  }\n": types.GetASpaceBlogByIdDocument,
    "\n  query GetAllMembers($spaceId: String!, $page: Float!) {\n    getAllMembersOfASpace(input: { spaceId: $spaceId, page: $page, limit: 5 }) {\n      users {\n        member: userId {\n          _id\n          image {\n            url\n            hash\n          }\n          firstName\n          lastName\n          email\n          displayName\n        }\n      }\n      total\n    }\n  }\n": types.GetAllMembersDocument,
    "\n  fragment Room on SpaceRoom {\n    _id\n    slug\n    name\n    description\n  }\n": types.RoomFragmentDoc,
    "\n  query GetAllRooms($spaceId: String!) {\n    getAllSpaceRooms(spaceId: $spaceId) {\n      ...Room\n    }\n  }\n": types.GetAllRoomsDocument,
    "\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      _id\n    }\n  }\n": types.CreateRoomDocument,
    "\n  mutation InviteRoom($data: SpaceInviteInput!) {\n    createSpaceInvite(input: $data) {\n      user {\n        _id\n        displayName\n        image {\n          hash\n          url\n        }\n        firstName\n        lastName\n        email\n      }\n      hasAccepted\n    }\n  }\n": types.InviteRoomDocument,
    "\n  query GetRoomInvites($room: ID!) {\n    getSpaceInviteInfo(spaceRoomId: $room) {\n      inviteTo {\n        user {\n          _id\n          displayName\n          image {\n            hash\n            url\n          }\n          firstName\n          lastName\n          email\n        }\n        hasAccepted\n      }\n      _id\n    }\n  }\n": types.GetRoomInvitesDocument,
    "\n  fragment Space on Space {\n    _id\n    name\n    slug\n    members {\n      email\n      roleType\n    }\n    spaceImage {\n      hash\n      url\n    }\n    isEnabledJoin\n    isPublishedToDiscovery\n  }\n": types.SpaceFragmentDoc,
    "\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n    }\n  }\n": types.SpaceDocument,
    "\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n": types.EditSpaceDocument,
    "\n  query GetAllSpaces {\n    getAllSpaces {\n      ...Space\n    }\n  }\n": types.GetAllSpacesDocument,
    "\n  query GetMySpaces {\n    getMySpaces {\n      ...Space\n    }\n  }\n": types.GetMySpacesDocument,
    "\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n": types.JoinSpaceDocument,
    "\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n": types.GetSpaceEmbedDocument,
    "\n  fragment Message on Message {\n    _id: _sk\n    content\n    createdAt\n    senderId\n    spaceId\n    senderProfile {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n": types.MessageFragmentDoc,
    "\n  fragment UserMessage on UserMessage {\n    _id: _sk\n    content\n    createdAt\n    senderId\n    spaceId\n    senderProfile {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n": types.UserMessageFragmentDoc,
    "\n  query DirectMessages($input: UserQueryMessageInput) {\n    listMessagesForUser(input: $input) {\n      items {\n        ...Message\n      }\n      nextToken\n    }\n  }\n": types.DirectMessagesDocument,
    "\n  mutation PostDirectMessage($input: UserMessageInput) {\n    createUserMessage(input: $input) {\n      ...UserMessage\n    }\n  }\n": types.PostDirectMessageDocument,
    "\n  subscription SubscribeDirectMessage($spaceId: ID, $senderId: String, $receiverId: String) {\n    onCreateUserMessage(spaceId: $spaceId, senderId: $senderId, receiverId: $receiverId) {\n      ...UserMessage\n    }\n  }\n": types.SubscribeDirectMessageDocument,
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
export function gql(source: "\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      _id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetArchives($spaceId: String!) {\n    getAllSpaceArchives(spaceId: $spaceId) {\n      _id\n      archiveName\n    }\n  }\n"): (typeof documents)["\n  query GetArchives($spaceId: String!) {\n    getAllSpaceArchives(spaceId: $spaceId) {\n      _id\n      archiveName\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      archiveName\n      spaceBlogs {\n        ...Blog\n      }\n    }\n  }\n"): (typeof documents)["\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      archiveName\n      spaceBlogs {\n        ...Blog\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment Blog on SpaceBlog {\n    _id\n    slug\n    title\n    body\n    description\n    author {\n      displayName\n      image{\n        hash\n        url\n      }\n    }\n  }\n"): (typeof documents)["\n  fragment Blog on SpaceBlog {\n    _id\n    slug\n    title\n    body\n    description\n    author {\n      displayName\n      image{\n        hash\n        url\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CreateBlog(\n    $space: String!\n    $archive: ID!\n    $title: String!\n    $body: String\n    $description: String\n  ) {\n    createNewSpaceBlog(\n      input: {\n        spaceSlug: $space\n        title: $title\n        body: $body\n        description: $description\n        archiveId: $archive\n      }\n    ) {\n      ...Blog\n    }\n  }\n"): (typeof documents)["\n  mutation CreateBlog(\n    $space: String!\n    $archive: ID!\n    $title: String!\n    $body: String\n    $description: String\n  ) {\n    createNewSpaceBlog(\n      input: {\n        spaceSlug: $space\n        title: $title\n        body: $body\n        description: $description\n        archiveId: $archive\n      }\n    ) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation EditBlog($blog: String!, $archive: String, $data: CreateEditSpaceBlog!) {\n    editASpaceBlog(input: { editId: $blog, archiveId: $archive, editableObject: $data }) {\n      ...Blog\n    }\n  }\n"): (typeof documents)["\n  mutation EditBlog($blog: String!, $archive: String, $data: CreateEditSpaceBlog!) {\n    editASpaceBlog(input: { editId: $blog, archiveId: $archive, editableObject: $data }) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation DeleteSpaceBlog($id: ID!) {\n    deleteSpaceBlog(spaceBlogId: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteSpaceBlog($id: ID!) {\n    deleteSpaceBlog(spaceBlogId: $id)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n   query SpaceBlogs($spaceId: String) {\n    getAllSpaceBlogs(spaceId: $spaceId) {\n      ...Blog\n    }\n  }\n"): (typeof documents)["\n   query SpaceBlogs($spaceId: String) {\n    getAllSpaceBlogs(spaceId: $spaceId) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetASpaceBlogById($spaceBlogId: String!) {\n    getASpaceBlogById(spaceBlogId: $spaceBlogId) {\n      ...Blog\n    }\n  }\n"): (typeof documents)["\n  query GetASpaceBlogById($spaceBlogId: String!) {\n    getASpaceBlogById(spaceBlogId: $spaceBlogId) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetAllMembers($spaceId: String!, $page: Float!) {\n    getAllMembersOfASpace(input: { spaceId: $spaceId, page: $page, limit: 5 }) {\n      users {\n        member: userId {\n          _id\n          image {\n            url\n            hash\n          }\n          firstName\n          lastName\n          email\n          displayName\n        }\n      }\n      total\n    }\n  }\n"): (typeof documents)["\n  query GetAllMembers($spaceId: String!, $page: Float!) {\n    getAllMembersOfASpace(input: { spaceId: $spaceId, page: $page, limit: 5 }) {\n      users {\n        member: userId {\n          _id\n          image {\n            url\n            hash\n          }\n          firstName\n          lastName\n          email\n          displayName\n        }\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment Room on SpaceRoom {\n    _id\n    slug\n    name\n    description\n  }\n"): (typeof documents)["\n  fragment Room on SpaceRoom {\n    _id\n    slug\n    name\n    description\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetAllRooms($spaceId: String!) {\n    getAllSpaceRooms(spaceId: $spaceId) {\n      ...Room\n    }\n  }\n"): (typeof documents)["\n  query GetAllRooms($spaceId: String!) {\n    getAllSpaceRooms(spaceId: $spaceId) {\n      ...Room\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      _id\n    }\n  }\n"): (typeof documents)["\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation InviteRoom($data: SpaceInviteInput!) {\n    createSpaceInvite(input: $data) {\n      user {\n        _id\n        displayName\n        image {\n          hash\n          url\n        }\n        firstName\n        lastName\n        email\n      }\n      hasAccepted\n    }\n  }\n"): (typeof documents)["\n  mutation InviteRoom($data: SpaceInviteInput!) {\n    createSpaceInvite(input: $data) {\n      user {\n        _id\n        displayName\n        image {\n          hash\n          url\n        }\n        firstName\n        lastName\n        email\n      }\n      hasAccepted\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetRoomInvites($room: ID!) {\n    getSpaceInviteInfo(spaceRoomId: $room) {\n      inviteTo {\n        user {\n          _id\n          displayName\n          image {\n            hash\n            url\n          }\n          firstName\n          lastName\n          email\n        }\n        hasAccepted\n      }\n      _id\n    }\n  }\n"): (typeof documents)["\n  query GetRoomInvites($room: ID!) {\n    getSpaceInviteInfo(spaceRoomId: $room) {\n      inviteTo {\n        user {\n          _id\n          displayName\n          image {\n            hash\n            url\n          }\n          firstName\n          lastName\n          email\n        }\n        hasAccepted\n      }\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment Space on Space {\n    _id\n    name\n    slug\n    members {\n      email\n      roleType\n    }\n    spaceImage {\n      hash\n      url\n    }\n    isEnabledJoin\n    isPublishedToDiscovery\n  }\n"): (typeof documents)["\n  fragment Space on Space {\n    _id\n    name\n    slug\n    members {\n      email\n      roleType\n    }\n    spaceImage {\n      hash\n      url\n    }\n    isEnabledJoin\n    isPublishedToDiscovery\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n    }\n  }\n"): (typeof documents)["\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n"): (typeof documents)["\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetAllSpaces {\n    getAllSpaces {\n      ...Space\n    }\n  }\n"): (typeof documents)["\n  query GetAllSpaces {\n    getAllSpaces {\n      ...Space\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetMySpaces {\n    getMySpaces {\n      ...Space\n    }\n  }\n"): (typeof documents)["\n  query GetMySpaces {\n    getMySpaces {\n      ...Space\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n"): (typeof documents)["\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n"): (typeof documents)["\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment Message on Message {\n    _id: _sk\n    content\n    createdAt\n    senderId\n    spaceId\n    senderProfile {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n"): (typeof documents)["\n  fragment Message on Message {\n    _id: _sk\n    content\n    createdAt\n    senderId\n    spaceId\n    senderProfile {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  fragment UserMessage on UserMessage {\n    _id: _sk\n    content\n    createdAt\n    senderId\n    spaceId\n    senderProfile {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n"): (typeof documents)["\n  fragment UserMessage on UserMessage {\n    _id: _sk\n    content\n    createdAt\n    senderId\n    spaceId\n    senderProfile {\n      displayName\n      firstName\n      image\n      lastName\n    }\n    images {\n      hash\n      url\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  query DirectMessages($input: UserQueryMessageInput) {\n    listMessagesForUser(input: $input) {\n      items {\n        ...Message\n      }\n      nextToken\n    }\n  }\n"): (typeof documents)["\n  query DirectMessages($input: UserQueryMessageInput) {\n    listMessagesForUser(input: $input) {\n      items {\n        ...Message\n      }\n      nextToken\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  mutation PostDirectMessage($input: UserMessageInput) {\n    createUserMessage(input: $input) {\n      ...UserMessage\n    }\n  }\n"): (typeof documents)["\n  mutation PostDirectMessage($input: UserMessageInput) {\n    createUserMessage(input: $input) {\n      ...UserMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(source: "\n  subscription SubscribeDirectMessage($spaceId: ID, $senderId: String, $receiverId: String) {\n    onCreateUserMessage(spaceId: $spaceId, senderId: $senderId, receiverId: $receiverId) {\n      ...UserMessage\n    }\n  }\n"): (typeof documents)["\n  subscription SubscribeDirectMessage($spaceId: ID, $senderId: String, $receiverId: String) {\n    onCreateUserMessage(spaceId: $spaceId, senderId: $senderId, receiverId: $receiverId) {\n      ...UserMessage\n    }\n  }\n"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;