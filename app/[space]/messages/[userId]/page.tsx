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

const SpaceThread = () => {
  const { id: spaceId } = useSpace();

  const hasScrolled = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  const { data, loading, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { spaceId, nextToken: "" },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (!data?.listMessagesForSpace) return;
      if (data?.listMessagesForSpace?.items!?.length > 0 && !hasScrolled.current && bottom.current?.scrollIntoView) {
        bottom?.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const [postMessage] = useMutation(POST_SPACE_MESSAGE, {
    update(cache, { data }) {
      const cacheId = cache.identify(data.createMessage);
      if (!cacheId) return;
      cache.modify({
        fields: {
          listMessagesForSpace: (prevMessages = [], { toReference }) => ({
            ...prevMessages,
            items: [...prevMessages.items, toReference(cacheId)],
          }),
        },
      });
    },
  });

  const handleResize = () => {
    // if (chatbox.current.clientHeight === height) return;
    // setHeight(chatbox.current.clientHeight);
    // bottom?.current?.scrollIntoView();
  };

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForSpace?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handlePost = useCallback(async (editor: Editor, images: string[], saveImages: () => void) => {
    const post = editor.getJSON();
    console.log(post);
    const message = JSON.stringify(post);
    // const files = images.map((img) => img.url);
    editor.commands.clearContent();
    // postMessage({
    //   variables: {
    //     spaceId,
    //     message: message,
    //     email,
    //     images: await saveImages(),
    //   },
    //   optimisticResponse: {
    //     createMessage: {
    //       _id: "TEMP_ID",
    //       content: message,
    //       createdAt: "2023-11-23T10:38:59.321Z",
    //       files: images,
    //       ownerEmail: email,
    //       spaceId: "6541fb2b6bb5c182179337d6",
    //       owner: {
    //         displayName: name,
    //         firstName: "",
    //         image: image,
    //         lastName: "",
    //       },
    //       __typename: "Message",
    //     },
    //   },
    // });
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, []);

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { spaceId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForSpace?.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;

        const newCache: GetSpaceMessagesQuery = {
          ...prev,
          listMessagesForSpace: {
            ...prev?.listMessagesForSpace,
            //@ts-ignore
            items: [...prev?.listMessagesForSpace?.items, message],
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
        <Posts posts={data?.listMessagesForSpace?.items} onFetchMore={handleFetch} onSubscribe={handleSubscription} />
        <div ref={bottom} />
      </div>
      <div className={styles.feed__editor}>
        <MessageForm onClick={handlePost} onResize={handleResize} />
      </div>
    </div>
  );
};

export default SpaceThread;
