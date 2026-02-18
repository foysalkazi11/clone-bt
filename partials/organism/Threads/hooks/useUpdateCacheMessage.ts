import { ApolloCache } from "@apollo/client";
import {
  addCommentToMedia,
  addCommentToMeetStream,
} from "@graphql/cache/_thread";
import {
  HubMessageFilterTypeEnum,
  MeetStatusEnum,
  MeetupTypeEnum,
  MessageOrderType,
} from "@type/graphql";
import { useMuteStatus } from "context/Mute.context";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";

const useUpdateCacheMessage = () => {
  const { isExist } = useMuteStatus();
  const handleToUpdateCacheMessage = (
    cache: ApolloCache<object>,
    message: Message,
    queryVariables?: TSpaceMessageQuery,
  ) => {
    const {
      mediaId,
      blogId,
      roomInfo,
      spaceInfo,
      meetInfo,
      parentId,
      senderId,
      senderInfo,
      space,
      receiverId,
    } = message;
    //console.log({ cache, message, queryVariables });

    if (
      (!senderId || !isExist("muteUserList", senderId as string)) && // Only check if senderId exists
      (!space || !isExist("mutedSpaceList", space as string)) && // Only check if space exists
      (!roomInfo?.slug || !isExist("mutedRoomList", roomInfo.slug as string)) && // Only check if roomInfo.slug exists
      (!mediaId || isExist("unMutedMediaList", mediaId as string)) && // Only check if mediaId exists
      (!blogId || isExist("unMutedBlogList", blogId as string)) // Only check if blogId exists
    ) {
      const variablesHub: TSpaceMessageQuery = queryVariables || {
        messageId: "",
        nextToken: "",
        order: MessageOrderType.Ascending,
        prevToken: "",
        receiver: "",
        room: "",
        space: "home",
        user: "",
        hubMessageFilterType: HubMessageFilterTypeEnum.All,
      };
      addCommentToMedia(cache, message, variablesHub);
    }

    if (
      spaceInfo?.slug !== "home" &&
      (!senderId || !isExist("muteUserList", senderId as string)) && // Only check if senderId exists
      // (!space || !isExist("mutedSpaceList", space as string)) && // Only check if space exists
      (!roomInfo?.slug || !isExist("mutedRoomList", roomInfo.slug as string)) && // Only check if roomInfo.slug exists
      (!mediaId || isExist("unMutedMediaList", mediaId as string)) && // Only check if mediaId exists
      (!blogId || isExist("unMutedBlogList", blogId as string)) // Only check if blogId exists
    ) {
      const variablesSpace: TSpaceMessageQuery = queryVariables || {
        messageId: "",
        nextToken: "",
        order: MessageOrderType.Ascending,
        prevToken: "",
        receiver: "",
        room: "",
        space: spaceInfo?.slug || "",
        user: "",
        hubMessageFilterType: HubMessageFilterTypeEnum.All,
      };
      addCommentToMedia(cache, message, variablesSpace);
    }

    if (
      (!senderId || !isExist("muteUserList", senderId as string)) &&
      (mediaId || blogId)
    ) {
      const variables: TSpaceMessageQuery = queryVariables || {
        order: MessageOrderType.Ascending,
        nextToken: "",
        prevToken: "",
        space: spaceInfo?.slug || "",
        mediaId: message.mediaId || "",
        blogId: message.blogId || "",
      };
      addCommentToMedia(cache, message, variables);
    }

    if (
      (!senderId || !isExist("muteUserList", senderId as string)) &&
      roomInfo?.slug
    ) {
      const variables: TSpaceMessageQuery = queryVariables || {
        messageId: "",
        nextToken: "",
        order: MessageOrderType.Ascending,
        prevToken: "",
        receiver: "",
        room: roomInfo?.slug || "",
        space: spaceInfo?.slug || "",
        user: "",
        hubMessageFilterType: HubMessageFilterTypeEnum.All,
      };
      addCommentToMedia(cache, message, variables);
    }

    // if (
    //   (!senderId || !isExist("muteUserList", senderId as string)) &&
    //   meetInfo?.meetId &&
    //   meetInfo.meetupType === MeetupTypeEnum.Meet &&
    //   parentId
    // ) {
    //   const variables: TSpaceMessageQuery = {
    //     order: MessageOrderType.Ascending,
    //     nextToken: "",
    //     prevToken: "",
    //     space: "home",
    //     room: roomInfo?.slug || "",
    //     user: "",
    //     messageId: "",
    //     receiver: receiverId,
    //   };
    //   addCommentToMedia(cache, message, variables);
    // }
    if (
      (!senderId || !isExist("muteUserList", senderId as string)) &&
      meetInfo?.meetId &&
      meetInfo.meetupType !== MeetupTypeEnum.Meet &&
      parentId
    ) {
      const variables: TSpaceMessageQuery = queryVariables || {
        order: MessageOrderType.Ascending,
        nextToken: "",
        prevToken: "",
        space: spaceInfo?.slug || "",
        meetId: meetInfo?.meetId || "",
        room: roomInfo?.slug || "",
      };
      addCommentToMeetStream(cache, message, variables);
    }
    // Add comment to meet stream if meetup type is not meet and parent id is not present
    if (
      (!senderId || !isExist("muteUserList", senderId as string)) &&
      meetInfo?.meetId &&
      meetInfo.meetupType !== MeetupTypeEnum.Meet &&
      !parentId
    ) {
      const variables: TSpaceMessageQuery = queryVariables || {
        order: MessageOrderType.Ascending,
        nextToken: "",
        prevToken: "",
        space: spaceInfo?.slug || "",
        meetId: meetInfo?.meetId || "",
        room: roomInfo?.slug || "",
      };
      addCommentToMeetStream(cache, message, variables);
    }
    if (
      (!senderId || !isExist("muteUserList", senderId as string)) &&
      meetInfo?.meetId &&
      meetInfo.meetStatus === MeetStatusEnum.Closed &&
      parentId
    ) {
      const CurrentMeetupVariables: TSpaceMessageQuery = queryVariables || {
        space: spaceInfo?.slug || "",
        room: roomInfo?.slug || "",
        meetFilter: {
          meetStatus: MeetStatusEnum.NotClosed,
          meetupType: MeetupTypeEnum.All,
        },
      };
      addCommentToMeetStream(cache, message, CurrentMeetupVariables);
    }
    // if (
    //   (!senderId || !isExist("muteUserList", senderId as string)) &&
    //   meetInfo?.meetId &&
    //   meetInfo.meetupType !== MeetupTypeEnum.Meet &&
    //   !parentId
    // ) {
    //   const variables: TSpaceMessageQuery = {
    //     order: MessageOrderType.Ascending,
    //     nextToken: "",
    //     prevToken: "",
    //     space: spaceInfo?.slug || "",
    //     meetId: meetInfo?.meetId || "",
    //     room: roomInfo?.slug || "",
    //   };
    //   addCommentToMeetStream(cache, message, variables);
    // }
  };

  return handleToUpdateCacheMessage;
};

export default useUpdateCacheMessage;
