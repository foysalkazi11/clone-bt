import { ApolloCache } from "@apollo/client";
import { addCommentToMedia } from "@graphql/cache/_thread";
import { MessageOrderType } from "@type/graphql";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";

const useUpdateCacheMessage = () => {
  const handleToUpdateCacheMessage = (
    cache: ApolloCache<object>,
    message: Message,
  ) => {
    const { mediaId, blogId, roomInfo, spaceInfo } = message;
    const variablesHub: TSpaceMessageQuery = {
      messageId: "",
      nextToken: "",
      order: MessageOrderType.Ascending,
      prevToken: "",
      receiver: "",
      room: "",
      space: "home",
      user: "",
    };
    addCommentToMedia(cache, message, variablesHub);

    if (spaceInfo?.slug !== "home") {
      const variablesSpace: TSpaceMessageQuery = {
        messageId: "",
        nextToken: "",
        order: MessageOrderType.Ascending,
        prevToken: "",
        receiver: "",
        room: "",
        space: spaceInfo?.slug || "",
        user: "",
      };
      addCommentToMedia(cache, message, variablesSpace);
    }

    if (mediaId || blogId) {
      const variables: TSpaceMessageQuery = {
        order: MessageOrderType.Ascending,
        nextToken: "",
        prevToken: "",
        space: spaceInfo?.slug || "",
        mediaId: message.mediaId || "",
        blogId: message.blogId || "",
      };
      addCommentToMedia(cache, message, variables);
    }

    if (roomInfo?.slug) {
      const variables: TSpaceMessageQuery = {
        messageId: "",
        nextToken: "",
        order: MessageOrderType.Ascending,
        prevToken: "",
        receiver: "",
        room: roomInfo?.slug || "",
        space: spaceInfo?.slug || "",
        user: "",
      };
      addCommentToMedia(cache, message, variables);
    }
  };

  return handleToUpdateCacheMessage;
};

export default useUpdateCacheMessage;
