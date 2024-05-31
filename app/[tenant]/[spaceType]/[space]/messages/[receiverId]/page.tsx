"use client";

import { Editor } from "@tiptap/react";
import React, { useCallback } from "react";

import MessageForm, { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import { useMutation } from "@apollo/client";
import Posts from "@atomic/organism/Threads/partials/Posts.component";
import ThreadHeader from "@atomic/organism/Threads/partials/ThreadHeader.component";
import { POST_DIRECT_MESSAGE } from "@graphql/message.graphql";

import styles from "./page.module.scss";
import useDirectMessages from "../hooks/useDirectMessages";
import { useSearchParams } from "next/navigation";
import { addConversation } from "@graphql/cache/_message";
import { useUser } from "context/Auth.context";
import getTimestamp from "utils/date/getTimestamp";

interface MessagePageProps {
  params: {
    receiverId: string;
    space: string;
  };
}

const MessagePage = ({ params: { space, receiverId } }: MessagePageProps) => {
  const searchParams = useSearchParams();
  const receiverName = searchParams.get("user") ?? "Unknown";
  const { id, name, image } = useUser();
  const { data, fetchMore, subscribeToMore } = useDirectMessages({
    limit: 20,
    space,
    receiverId,
  });

  const [postMessage] = useMutation(POST_DIRECT_MESSAGE, {
    update(cache, { data }) {
      if (!data || !data?.createUserMessage) return;

      const cacheId = cache.identify(data.createUserMessage);
      if (!cacheId) return;

      cache.modify({
        fields: {
          listMessagesForUser: (prevMessages = [], { toReference }) => ({
            ...prevMessages,
            items: [toReference(cacheId), ...prevMessages.items],
          }),
        },
      });

      const chat = data?.createUserMessage;
      addConversation(cache, space, {
        message: {
          __typename: "Message",
          content: chat.content,
          createdAt: chat.createdAt,
          receiverId: chat.receiverId,
          senderId: chat.senderId,
        },
        user: chat.receiverProfile,
        targetUserId: id,
        space,
      });
    },
  });

  const handlePost = useCallback(
    async (content: MessageContent) => {
      const createdAt = getTimestamp();
      await postMessage({
        variables: {
          input: { space, receiverId, content: content.content, images: content.images, mentions: content.mentions },
        },
        optimisticResponse: {
          createUserMessage: {
            createdAt,
            _id: "UNKNOWN" + createdAt,
            content: content.content,
            images: content.images,
            link: null,
            files: [],
            senderProfile: {
              _id: id,
              displayName: name,
              image: image,
              __typename: "UserProfile",
            },
            receiverProfile: {
              _id: receiverId,
              displayName: receiverName,
              image: "",
              __typename: "UserProfile",
            },
            isPinned: false,
            space: space,
            receiverId: receiverId,
            senderId: id,
            __typename: "Message",
            emojis: [],
          },
        },
      });
    },
    [id, image, name, postMessage, receiverId, receiverName, space],
  );

  return (
    <div className={styles.feed}>
      <ThreadHeader title={receiverName} />
      <div className={styles.feed__content}>
        <Posts
          //@ts-ignore
          posts={data?.listMessagesForUser?.items ?? []}
          onFetchMore={fetchMore}
          onSubscribe={subscribeToMore}
          onDelete={() => null}
          onEdit={() => null}
          onViewReply={() => null}
          onCopyText={() => null}
          onReact={() => null}
        />
        {/* <div ref={lastMessage} /> */}
      </div>
      <div className={styles.feed__editor}>
        <MessageForm onClick={handlePost} />
      </div>
    </div>
  );
};

export default MessagePage;
