import { useMutation } from "@apollo/client";
import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
//import { handleToUpdateCacheMessage } from "@graphql/cache/_thread";
import { CREATE_POST, EDIT_POST } from "@graphql/thread.graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useCallback } from "react";
import getTimestamp from "utils/date/getTimestamp";
import { useRoom } from "context/Room.context";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import useUpdateCacheMessage from "./useUpdateCacheMessage";
import { uniqueId } from "lodash";
import isEmpty from "@atomic/templates/messages/thread/utils/isEmpty";
import { useParams } from "next/navigation";
import { useTenant } from "context/Tenant.context";

const removeTypenameAndId = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(removeTypenameAndId);
  }
  if (obj !== null && typeof obj === "object") {
    const newObj: any = {};
    for (const key in obj) {
      if (
        key !== "__typename" &&
        key !== "image" &&
        key !== "thumbnail" &&
        key !== "senderInfo" &&
        key !== "location" &&
        key !== "averageRatings" &&
        key !== "myRating" &&
        key !== "ratingsCount" &&
        key !== "totalRatings" &&
        key !== "tags" &&
        key !== "pricing" &&
        key !== "modifiedAt" &&
        key !== "customThumbnail"
      ) {
        newObj[key] = removeTypenameAndId(obj[key]);
      }
    }
    return newObj;
  }
  return obj;
};

const processFilesForMutation = (files: any[]): any[] => {
  if (!files || !Array.isArray(files)) return [];
  return files.map((file) => {
    const processedFile = removeTypenameAndId(file);
    // Remove thumbnail field from files for mutation input
    const { thumbnail, ...fileWithoutThumbnail } = processedFile;
    return fileWithoutThumbnail;
  });
};

interface IUsePost {
  selected: TSelectedMessage;
  receiver?: string | undefined;
  memberId?: string | undefined;
  messagePointer?: string | undefined;
  mediaId?: string;
  blogId?: string;
  archiveId?: string;
  meetId?: string;
  room?: string;
}
const usePostMessage = (
  onReset: () => void,
  data: IUsePost,
  variables?: TSpaceMessageQuery,
) => {
  const {
    selected,
    mediaId = "",
    blogId = "",
    archiveId = "",
    meetId = "",
    room = "",
  } = data;
  const { chat } = useParams();
  const { id, name } = useUser();
  const { space, id: spaceId } = useSpace();
  const { slug } = useTenant();
  const { roomSlug } = useRoom();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [postMessage] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      //addMessageToThread(cache, data?.createMessage);
      console.log({ usePost: data?.createMessage });
      handleToUpdateCacheMessage(cache, data?.createMessage, variables);
    },
  });
  const [editMessage] = useMutation(EDIT_POST);

  const handlePost = useCallback(
    async (
      content: MessageContent,
      editId: string,
      messageAsAdmin?: boolean,
    ) => {
      if (isEmpty(content)) return;
      // const createdAt = getTimestamp();
      const createdAt = new Date().toISOString();
      const optimisticPost: Message = {
        __typename: "Message",
        _id: uniqueId(),
        space: spaceId,
        content: content.content,
        senderId: id,
        senderInfo: {
          displayName: name,
          _id: id,
          firstName: "",
          lastName: "",
          isInMeet: false,
          __typename: "UserProfile",
        },
        files: [],
        parentId: selected.parent?._id ?? "",
        isPinned: false,
        totalReplies: 0,
        links: [],
        mediaId: mediaId ?? null,
        blogId: blogId ?? null,
        spaceInfo: {
          slug: spaceId,
          name: space.name,
          spaceType: space.spaceType,
          __typename: "BasicSpace",
        },
        replySiblingParentId:
          selected.sibling !== null
            ? {
                __typename: selected.sibling.__typename,
                senderInfo: selected.sibling.senderInfo,
              }
            : null,
        replies: [],
        emojis: [],
        createdAt,
        inheritance: {
          breadcrumb: "",
          link: "",
          source: "",
          __typename: "MessageInheritance",
        },

        chatId: null, // Default to null
        isPrivate: false, // Default to false
        privateMessageReceivers: [], // Default to an empty array
        receiverId: null, // Default to null
        receiverInfo: null, // Default to null
        roomInfo: null, // Default to null
        meetInfo: null, // Default to null
        blogInfo: null, // Default to null
        archiveInfo: null, // Default to null
        mediaInfo: null, // Default to null
        chatInfo: null, // Default to null
        tenantId: slug || "", // Default to an empty string
      };

      if (editId !== "") {
        editMessage({
          variables: {
            input: {
              _id: editId,
              ...content,
              files: processFilesForMutation(content?.files),
            },
          },
          // optimisticResponse: {
          //   editAMessage: optimisticPost,
          // },
        });
      } else {
        postMessage({
          variables: {
            input: {
              space: spaceId,
              room: roomSlug,
              parentId: selected.parent?._id,
              replySiblingParentId: selected.sibling?._id,
              archiveId: archiveId || "",
              mediaId: mediaId || "",
              blogId: blogId || "",
              meetId: meetId || "",
              personalMessageId: chat ? id : "",
              ...content,
              files: processFilesForMutation(content?.files),
              messageAsAdmin: messageAsAdmin ?? false,
            },
          },
          // optimisticResponse: {
          //   createMessage: optimisticPost,
          // },
        });
      }
      onReset();
    },
    [
      spaceId,
      id,
      name,
      selected.parent?._id,
      selected.sibling,
      mediaId,
      blogId,
      space.name,
      space.spaceType,
      slug,
      onReset,
      editMessage,
      postMessage,
      roomSlug,
      archiveId,
      meetId,
      chat,
    ],
  );
  return handlePost;
};

export default usePostMessage;
