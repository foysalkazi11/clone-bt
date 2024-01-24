"use client";

import { Editor } from "@tiptap/react";
import React, { useCallback, useRef } from "react";

import styles from "./page.module.scss";
import { GET_SPACE_MESSAGES, POST_SPACE_MESSAGE, SUBCRIBE_SPACE_MESSAGE } from "@graphql/aws/Space.graphql";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { GetSpaceMessagesQuery } from "@type/aws/graphql";
import { useSpace } from "hooks/useSpace";
import { useMutation, useQuery } from "@apollo/client";
import Posts from "@atomic/organism/Threads/partials/Posts.component";
import ThreadHeader from "@atomic/organism/Threads/partials/ThreadHeader.component";
import { GET_DIRECT_MESSAGES, POST_DIRECT_MESSAGE, SUBSCRIBE_DIRECT_MESSAGE } from "@graphql/threads.graphql";
import { DirectMessagesQuery, Message } from "@type/graphql";

interface MessagePageProps {
  params: {
    receiverId: string;
    space: string;
  };
}

const MessagePage = ({ params: { space, receiverId } }: MessagePageProps) => {
  const hasScrolled = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  const { data, fetchMore, subscribeToMore } = useQuery(GET_DIRECT_MESSAGES, {
    variables: { input: { space, receiverId, limit: 50, nextToken: "" } },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (!data?.listMessagesForUser) return;
      if (data?.listMessagesForUser?.items!?.length > 0 && !hasScrolled.current && bottom.current?.scrollIntoView) {
        bottom?.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const [postMessage] = useMutation(POST_DIRECT_MESSAGE, {
    update(cache, { data }) {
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
    },
  });

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForUser?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForUser?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handlePost = useCallback(
    async (editor: Editor, images: string[], saveImages: () => void) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);
      editor.commands.clearContent();
      postMessage({
        variables: {
          input: { space, content: message, receiverId },
        },
        optimisticResponse: {
          createUserMessage: {
            _id: "TEMP_ID",
            content: message,
            createdAt: "2024-01-24T16:45:17.774Z",
            senderId: "65ac7e596192856279e252a4",
            senderProfile: {
              displayName: "Wahid Hoque",
              firstName: "Wahid",
              image: "{}",
              lastName: "Hoque",
              __typename: "UserProfile",
            },
            images: [],
            space: "professional",
            __typename: "Message",
          },
        },
      });
      bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    },
    [postMessage, receiverId, space],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBSCRIBE_DIRECT_MESSAGE,
      variables: { space, senderId: "65ac7e596192856279e252a4", receiverId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateUserMessage;
        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForUser?.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;

        const newCache: DirectMessagesQuery = {
          ...prev,
          listMessagesForUser: {
            ...prev?.listMessagesForUser,
            items: [...prev?.listMessagesForUser?.items, message],
          },
        };
        return newCache;
      },
    });
  };

  return (
    <div className={styles.feed}>
      <ThreadHeader />
      <div className={styles.feed__content}>
        <Posts posts={data?.listMessagesForUser?.items} onFetchMore={handleFetch} onSubscribe={handleSubscription} />
        <div ref={bottom} />
      </div>
      <div className={styles.feed__editor}>
        <MessageForm onClick={handlePost} />
      </div>
    </div>
  );
};

export default MessagePage;
