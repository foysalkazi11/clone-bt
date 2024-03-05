"use client";

import { Editor } from "@tiptap/react";
import React, { useCallback } from "react";

import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { useMutation } from "@apollo/client";
import Posts from "@atomic/organism/Threads/partials/Posts.component";
import ThreadHeader from "@atomic/organism/Threads/partials/ThreadHeader.component";
import { POST_DIRECT_MESSAGE } from "@graphql/message.graphql";

import styles from "./page.module.scss";
import useDirectMessages from "../hooks/useDirectMessages";
import { useSearchParams } from "next/navigation";
import parseMentions from "utils/message/parseMentions";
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
  const { data, fetchMore, subscribeToMore, lastMessage } = useDirectMessages({
    limit: 50,
    space,
    receiverId,
  });

  const [postMessage] = useMutation(POST_DIRECT_MESSAGE, {
    update(cache, { data }) {
      // lastMessage.current?.scrollIntoView({ behavior: "smooth", block: "end" });

      if (!data || !data?.createUserMessage) return;
      const cacheId = cache.identify(data.createUserMessage);
      if (!cacheId) return;

      cache.modify({
        fields: {
          listMessagesForUser: (prevMessages = [], { toReference }) => ({
            ...prevMessages,
            items: [...prevMessages.items, toReference(cacheId)],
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
    async (editor: Editor, images: Image[]) => {
      const post = editor.getJSON();
      const createdAt = getTimestamp();
      const message = JSON.stringify(post);

      editor.commands.clearContent();
      await postMessage({
        variables: {
          input: { space, content: message, receiverId },
        },
        optimisticResponse: {
          createUserMessage: {
            _id: "UNKNOWN" + createdAt,
            content: message,
            createdAt,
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
            images: images,
            isPinned: false,
            space: space,
            receiverId: receiverId,
            senderId: id,
            __typename: "Message",
          },
        },

        onCompleted() {},
      });
    },
    [id, image, name, postMessage, receiverId, receiverName, space],
  );

  if (!data) return;
  return (
    <div className={styles.feed}>
      <ThreadHeader title={receiverName} />
      <div className={styles.feed__content}>
        <Posts posts={data.listMessagesForUser.items!} onFetchMore={fetchMore} onSubscribe={subscribeToMore} />
        <div ref={lastMessage} />
      </div>
      <div className={styles.feed__editor}>
        <MessageForm onClick={handlePost} />
      </div>
    </div>
  );
};

export default MessagePage;
