"use client";

import { Editor } from "@tiptap/react";
import React, { useCallback } from "react";

import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { useMutation } from "@apollo/client";
import Posts from "@atomic/organism/Threads/partials/Posts.component";
import ThreadHeader from "@atomic/organism/Threads/partials/ThreadHeader.component";
import { POST_DIRECT_MESSAGE } from "@graphql/message.graphql";

import styles from "./page.module.scss";
import { optCreateMessage } from "@graphql/thread.graphql";
import useDirectMessages from "../hooks/useDirectMessages";
import { useSearchParams } from "next/navigation";
import parseMentions from "utils/message/parseMentions";
import { addConversation } from "@graphql/cache/_message";
import { useUser } from "context/Auth.context";

interface MessagePageProps {
  params: {
    receiverId: string;
    space: string;
  };
}

const MessagePage = ({ params: { space, receiverId } }: MessagePageProps) => {
  const searchParams = useSearchParams();
  const { id } = useUser();
  const { data, fetchMore, subscribeToMore, lastMessage } = useDirectMessages({
    limit: 50,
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
            items: [...prevMessages.items, toReference(cacheId)],
          }),
        },
      });

      addConversation(cache, space, {
        message: {},
        user: {
          _id: receiverId,
        },
        targetUserId: id,
        space,
      });
    },
  });

  const handlePost = useCallback(
    async (editor: Editor, images: Image[]) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);

      console.log(editor.getAttributes("link"));
      const mentions = parseMentions(post);

      editor.commands.clearContent();
      postMessage({
        variables: {
          input: { space, content: message, receiverId },
        },
        optimisticResponse: {
          createUserMessage: optCreateMessage({
            content: message,
            images: images,
          }),
        },
      });
      lastMessage.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    },
    [lastMessage, postMessage, receiverId, space],
  );

  if (!data) return;
  return (
    <div className={styles.feed}>
      <ThreadHeader title={searchParams.get("user") ?? "Unknown"} />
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
