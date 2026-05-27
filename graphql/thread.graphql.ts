import { gql } from "@type";

export const GET_SPACE_MESSAGES = gql(`
  query SpaceMessage(
    $space: String!
    $user: String
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $messageId: String
    $room: String
    $receiver: String
    $mediaId: String
    $parentId: String
    $blogId: String
    $meetId: String
    $getPastMeetUp: Boolean
    $meetFilter: MeetFilterInput
    $hubMessageFilterType: HubMessageFilterTypeEnum
    $channelId: ID
  ) {
    listMessagesForSpace(
      input: {
        limit: 20
        order: $order
        space: $space
        userId: $user
        nextToken: $nextToken
        prevToken: $prevToken
        messageId: $messageId
        room: $room
        receiverId: $receiver
        mediaId: $mediaId
        parentId: $parentId
        blogId: $blogId
        meetId: $meetId
        getPastMeetUp: $getPastMeetUp
        meetFilter: $meetFilter
        hubMessageFilterType: $hubMessageFilterType
        channelId: $channelId
      }
    ) {
      nextToken
      prevToken
      isFirstPage
      blogInfo {
        _id
        averageRatings
        myRating
        ratingsCount
        totalRatings
        type
        title
        description
      }
      mediaInfo {
        _id
        averageRatings
        myRating
        ratingsCount
        totalRatings
        type
        mediaType
        name
        
        description
        image
        thumbnail
        customThumbnail
        linkType
        previewUrl
      }

      items {
        ...Message
      }
    }
  }
`);
export const GET_SPACE_MESSAGES_GLOBAL = gql(`
  query SpaceMessageGlobal(
    $tenantId: String!
    $space: String!
    $user: String
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $messageId: String
    $room: String
    $receiver: String
    $mediaId: String
    $parentId: String
    $blogId: String
    $meetId: String
    $getPastMeetUp: Boolean
    $meetFilter: MeetFilterInput
    $hubMessageFilterType: HubMessageFilterTypeEnum
  ) {
    listMessagesForSpaceGlobal(
      input: {
        limit: 20
        order: $order
        space: $space
        tenantId: $tenantId
        userId: $user
        nextToken: $nextToken
        prevToken: $prevToken
        messageId: $messageId
        room: $room
        receiverId: $receiver
        mediaId: $mediaId
        parentId: $parentId
        blogId: $blogId
        meetId: $meetId
        getPastMeetUp: $getPastMeetUp
        meetFilter: $meetFilter
        hubMessageFilterType: $hubMessageFilterType
      }
    ) {
      nextToken
      prevToken
      isFirstPage
      blogInfo {
        _id
        averageRatings
        myRating
        ratingsCount
        totalRatings
        type
        title
        description
      }
      mediaInfo {
        _id
        averageRatings
        myRating
        ratingsCount
        totalRatings
        type
        mediaType
        name
        
        description
        image
        thumbnail
        customThumbnail
        linkType
        previewUrl
      }

      items {
        ...Message
      }
    }
  }
`);

export const SUBSCRIBE_SPACE_MESSAGE = gql(`
  subscription OnSpaceMessage($space: String, $tenantId: String!) {
    onCreateMessageBySpaceId(space: $space, tenantId: $tenantId) {
      ...SubscriptionMessage
    }
  }
`);

export const SUBSCRIBE_HUB_MESSAGE = gql(`
  subscription OnHubMessage($chatId: String!, $tenantId: String!) {
    onCreateHomeMessage(chatId: $chatId, tenantId: $tenantId) {
      ...SubscriptionMessage
    }
  }
`);

export const SUBSCRIBE_ROOM_MESSAGE = gql(`
  subscription OnRoomMessage($space: String!, $room: String!) {
    onCreateMessageByRoom(space: $space, room: $room) {
      ...SubscriptionMessage
    }
  }
`);

export const GET_MESSAGE_ID_BY_MEDIA_ID = gql(`
 query GetMessageIdFromMediaId($mediaId: String!) {
  getMessageIdFromMediaId(mediaId: $mediaId)
}
`);

export const CREATE_POST = gql(`
  mutation CreatePost($input: MessageInput) {
    createMessage(input: $input) {
      ...Message
    }
  }
`);

export const EDIT_POST = gql(`
  mutation EditPost($input: EditMessageInput!) {
    editAMessage(input: $input) {
      ...Message
    }
  }
`);

export const DELETE_POST = gql(`
  mutation DeleteAMessage($messageId: String!) {
    deleteAMessage(messageId: $messageId)
  }
`);

export const REACT_POST = gql(`
  mutation ToggleReaction($input: AddEmojiInput!) {
    toggleReaction: addEmojis(input: $input)
  }
`);

export const SEARCH_MESSAGE = gql(`
  query SearchMessage(
    $space: String!
    $user: String
    $nextToken: String
    $prevToken: String
    $order: MessageOrderType
    $messageId: String
    $room: String
    $receiver: String
    $searchTerm: String
    $fileType: String
    $userId: String
    $mediaType: MediaTypeEnum
  ) {
    listMessagesForSpace(
      input: {
        limit: 20
        order: $order
        space: $space
        userId: $user
        nextToken: $nextToken
        prevToken: $prevToken
        messageId: $messageId
        room: $room
        receiverId: $receiver
        filter: {
          searchTerm: $searchTerm
          fileType: $fileType
          userId: $userId
          mediaType: $mediaType
        }
      }
    ) {
      items {
        _id
        content
        createdAt
        senderInfo {
          _id
          firstName
          lastName
          displayName
          image
        }
      }
    }
  }
`);

gql(`
  fragment SubscriptionMessage on Message {
    _id
    space
    content
    plainContent
    createdAt
    mediaId
    blogId
    senderId
    chatId
    isPrivate
    messageAsAdmin
    privateMessageReceivers {
      _id
    }
    senderInfo {
      _id
      displayName
      firstName
      lastName
      isInMeet
      image
    }
    receiverId
    files {
      ...Content
    }
    parentId
    isPinned
    totalReplies
    links {
      ...Content
    }
    spaceInfo {
      slug
      name
      spaceType
    }
    roomInfo {
      name
      slug
    }
    meetInfo {
      ...MeetupFragment
    }
    emojis {
      ...EmojiFragment
    }
    channelId
    tenantId
    inheritance @client {
      source
      link
      breadcrumb
    }
  }
  fragment MessageFragment on Message {
    _id
    space
    content
    plainContent
    createdAt
    mediaId
    blogId
    senderId
    chatId
    isPrivate
    messageAsAdmin
    privateMessageReceivers{
      _id
    }
    senderInfo {
      _id
      displayName
      firstName
      lastName
      isInMeet
      image
    }
    receiverId
    receiverInfo {
      _id
      displayName
      lastName
      firstName
    }
    files {
      ...Content
    }
    parentId
    isPinned
    totalReplies
    links {
      ...Content
    }
    spaceInfo {
      slug
      name
      spaceType
    }
    roomInfo {
      name
      slug
    }
    meetInfo {
     ...MeetupFragment
    }
    replySiblingParentId {
      senderInfo {
        displayName
        firstName
        lastName
        isInMeet
      }
    }
    emojis {
      ...EmojiFragment
    }
    blogInfo {
      _id
      title
    }
    archiveInfo {
      _id
      archiveName
    }
    mediaInfo {
      _id
      name
    }
    chatInfo {
      _id
      chatUserName
    }
    channelId
    tenantId
    inheritance @client {
      source
      link
      breadcrumb
    }
  }
  fragment Message on Message {
    ...MessageFragment
    replies {
      ...MessageFragment
    }
  }
`);

gql(`
  fragment EmojiFragment on Emoji {
    name
    emoji
    emojiCode
    emojiCount
    image
    skinTone
    userList {
      userId {
        _id
        displayName
        firstName
        lastName
      }
    }
  }
`);
gql(`
  fragment MeetupFragment on BasicMeetup {
     meetId
     startedTime
      participants {
        _id
        displayName
        firstName
        image
        lastName
      }
      description
      name
      meetupType
      meetStatus
      meetNowEndTime
      slug
      createdAt
      _id
      scheduleMeetMembers {
          meetingJoinStatus
        }
        scheduleMessageSetting {
          date
          duration
          time
          durationUnit
        }
      isJoinable
  }
`);
