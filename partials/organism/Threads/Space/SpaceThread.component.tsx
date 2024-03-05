import React, { Fragment, useCallback, useRef, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { Editor } from "@tiptap/react";

import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import {
  GET_REPLIES,
  GET_SPACE_MESSAGES,
  POST_THREAD,
  SUBCRIBE_SPACE_MESSAGE,
  optCreateMessage,
} from "@graphql/thread.graphql";

import styles from "./SpaceThread.module.scss";
import parseMentions from "utils/message/parseMentions";
import { useParams, useSearchParams } from "next/navigation";

const SpaceThread = () => {
  const { space, isHome } = useSpace();
  const params = useParams<{ space: string }>();
  const spaceId = params.space;
  const searchParams = useSearchParams();
  const hasScrolled = useRef(false);
  const bottom = useRef<HTMLDivElement | null>(null);

  const [replyId, setReplyId] = useState("");

  const { cache } = useApolloClient();

  const [getReplies] = useLazyQuery(GET_REPLIES);
  const { data, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user: searchParams.get("user") },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (!data?.listMessagesForSpace) return;
      if (data?.listMessagesForSpace?.items!?.length > 0 && !hasScrolled.current && bottom.current?.scrollIntoView) {
        bottom?.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const [postMessage] = useMutation(POST_THREAD, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      const cacheId = cache.identify(data.createMessage);
      if (!cacheId) return;

      if (data.createMessage.parentId === "") {
        // Updating the cache for direct posts
        cache.modify({
          fields: {
            listMessagesForSpace: (prevMessages = [], { toReference }) => ({
              ...prevMessages,
              items: [...prevMessages.items, toReference(cacheId)],
            }),
          },
        });
      } else {
        // Updating the cache for replies
        cache.modify({
          id: `${data.createMessage.__typename}:${data.createMessage.parentId}`,
          fields: {
            replies(prevReplies = [], { toReference }) {
              return [...prevReplies, toReference(cacheId)];
            },
          },
        });
      }
    },
  });

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForSpace?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handlePost = useCallback(
    async (editor: Editor, images: Image[], link: string) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);
      const mentions = parseMentions(post);
      editor.commands.clearContent();
      postMessage({
        variables: {
          input: {
            space: spaceId,
            content: message,
            images,
            mentions,
            parentId: replyId,
          },
        },
        // optimisticResponse: {
        //   createMessage: optCreateMessage({
        //     content: message,
        //     images: images,
        //     parentId: replyId,
        //   }),
        // },
      }).then(() => {
        setReplyId("");
      });
      bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    },
    [postMessage, replyId, spaceId],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space: spaceId },
      // updateQuery: (prev, { subscriptionData }) => {
      //   if (!subscriptionData) return prev;
      //   if (!subscriptionData.data) return prev;
      //   const message = subscriptionData.data?.onCreateMessageBySpaceId;

      //   const alreadyExist = prev.listMessagesForSpace?.items?.some((data) => data?._id === message?._id);
      //   if (alreadyExist) return prev;

      //   const newCache = {
      //     ...prev,
      //     listMessagesForSpace: {
      //       ...prev?.listMessagesForSpace,
      //       items: [...prev?.listMessagesForSpace?.items!, message],
      //     },
      //   };

      //   return newCache;
      // },
    });
  };

  const handleAllReply = (parentId: string) => {
    getReplies({
      variables: {
        input: {
          parentId,
          space: spaceId,
          limit: 100,
          nextToken: "",
        },
      },
    }).then(({ data }) => {
      cache.modify({
        id: `Message:${parentId}`,
        fields: {
          replies(latestReplies = [], { toReference }) {
            if (!data || !data?.listReplyMessages) return latestReplies;
            // console.log(prevReplies, data?.listReplyMessages, toReference(data?.listReplyMessages[0]!));
            // return data?.listReplyMessages ?? [];
            const prevReplies = data.listReplyMessages.map((message) => toReference(message));
            console.log(prevReplies);
            return [...prevReplies, ...latestReplies];
          },
        },
      });
    });
  };

  return (
    <Fragment>
      <div className={styles.feed}>
        <ThreadHeader title={isHome ? "Space Hub" : space.name} />
        <div className={styles.feed__content}>
          <img src="/background/banner.png" alt="Hero Image" className={styles.feed__hero} />
          <Posts
            replyId={replyId}
            posts={data?.listMessagesForSpace?.items ?? []}
            onReply={(id) => setReplyId(id)}
            onViewReply={handleAllReply}
            onFetchMore={handleFetch}
            onSubscribe={handleSubscription}
          />
          <div ref={bottom} />
        </div>
        {!isHome && (
          <div className={styles.feed__editor}>
            <MessageForm onClick={handlePost} />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default SpaceThread;
