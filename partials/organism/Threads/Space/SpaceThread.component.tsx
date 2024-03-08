import React, { Fragment, useCallback, useRef, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { Editor } from "@tiptap/react";

import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import { GET_REPLIES, GET_SPACE_MESSAGES, POST_THREAD, SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";

import styles from "./SpaceThread.module.scss";
import parseMentions from "utils/message/parseMentions";
import { useParams, useSearchParams } from "next/navigation";

const SpaceThread = () => {
  const { space, isHome } = useSpace();

  const params = useParams<{ space: string }>();
  const searchParams = useSearchParams();
  const spaceId = params.space;
  const user = searchParams.get("user") ?? "";

  const editorRef = useRef<{ focus: () => void }>();
  const [replyId, setReplyId] = useState({ parentId: "", replySiblingId: "" });

  const { cache } = useApolloClient();
  const [getReplies] = useLazyQuery(GET_REPLIES);
  const { data, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user },
    notifyOnNetworkStatusChange: true,
    fetchPolicy: "cache-and-network",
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
              items: [toReference(cacheId), ...prevMessages.items],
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
  }, [data?.listMessagesForSpace?.nextToken, fetchMore]);

  const handlePost = useCallback(
    async (editor: Editor, images: Image[], link: string) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);
      const mentions = parseMentions(post);
      console.log({ post, message, link });
      editor.commands.clearContent();
      // await postMessage({
      //   variables: {
      //     input: {
      //       space: spaceId,
      //       content: message,
      //       images,
      //       mentions,
      //       link: "https://medium.com/@nadeem.ahmad.na/understanding-useimperativehandle-a-powerful-hook-for-react-development-46063e44e52a",
      //       ...replyId,
      //     },
      //   },
      // });
      setReplyId({ parentId: "", replySiblingId: "" });
    },
    [postMessage, replyId, spaceId],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space: spaceId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;
        const alreadyExist = prev.listMessagesForSpace?.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;
        const newCache = {
          ...prev,
          listMessagesForSpace: {
            ...prev?.listMessagesForSpace,
            items: [...prev?.listMessagesForSpace?.items!, message],
          },
        };
        return newCache;
      },
    });
  };

  const handleReply = (id: { parentId: string; replySiblingId: string }) => {
    setReplyId(id);
    editorRef.current?.focus();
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

            const prevReplies = data.listReplyMessages.map((message) => toReference(message));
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
          {/* <img src="/background/banner.png" alt="Hero Image" className={styles.feed__hero} /> */}
          <Posts
            posts={data?.listMessagesForSpace?.items ?? []}
            reply={replyId}
            onReply={handleReply}
            onViewReply={handleAllReply}
            onFetchMore={handleFetch}
            onSubscribe={handleSubscription}
          />
        </div>
        {!isHome && (
          <div className={styles.feed__editor}>
            <MessageForm ref={editorRef} onClick={handlePost} />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default SpaceThread;
