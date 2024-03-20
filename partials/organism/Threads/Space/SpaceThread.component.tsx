import React, { Fragment, useCallback, useRef, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation, useQuery } from "@apollo/client";

import MessageForm, { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import { GET_REPLIES, GET_SPACE_MESSAGES, POST_THREAD, SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";

import styles from "./SpaceThread.module.scss";
import { useParams, useSearchParams } from "next/navigation";
import getTimestamp from "utils/date/getTimestamp";
import { useUser } from "context/Auth.context";
import { DEFAULT_THREAD_REPLY, TThreadReply } from "@atomic/molecules/Post/Post.component";

const SpaceThread = () => {
  const { space, isHome } = useSpace();
  const { id, name, image } = useUser();

  const params = useParams<{ space: string }>();
  const searchParams = useSearchParams();
  const spaceId = params.space;
  const user = searchParams.get("user") ?? "";

  const editorRef = useRef<{ focus: () => void }>();
  const [reply, setReply] = useState<TThreadReply>(DEFAULT_THREAD_REPLY);

  const { cache } = useApolloClient();
  const [getReplies] = useLazyQuery(GET_REPLIES);
  const { data, fetchMore, subscribeToMore } = useQuery(GET_SPACE_MESSAGES, {
    variables: { nextToken: "", space: spaceId, user },
    notifyOnNetworkStatusChange: true,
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
            totalReplies: (prev) => prev + 1,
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
    async (content: MessageContent) => {
      const createdAt = getTimestamp();
      postMessage({
        variables: {
          input: {
            space: spaceId,
            parentId: reply.parent?._id,
            replySiblingId: reply.sibling?._id,
            ...content,
          },
        },
        optimisticResponse(vars) {
          return {
            createMessage: {
              createdAt,
              _id: "UNKNOWN" + createdAt,
              space: spaceId,
              content: content.content,
              images: content.images,
              link: null,
              senderProfile: {
                _id: id,
                displayName: name,
                image: image,
                __typename: "UserProfile",
              },
              parentId: reply.parent?._id ?? "",
              // These things need to be adjusted with more real value
              isPinned: false,
              totalReplies: 0,
              siblingMessage:
                reply.sibling !== null
                  ? {
                      __typename: reply.sibling.__typename,
                      senderProfile: reply.sibling.senderProfile,
                    }
                  : null,
              __typename: "Message",
              replies: [],
            },
          };
        },
      });
      setReply(DEFAULT_THREAD_REPLY);
    },
    [id, image, name, postMessage, reply, spaceId],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { space: spaceId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData) return prev;
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // For my own message cache shouldn't update for websocket ping
        const isMyMessage = message.senderProfile?._id === id;
        if (isMyMessage) return prev;

        console.log(message);

        if (message.parentId) {
          return {
            ...prev,
            listMessagesForSpace: {
              ...prev?.listMessagesForSpace,
              items: prev?.listMessagesForSpace?.items.map((item) => {
                if (item._id === message.parentId) {
                  return {
                    ...item,
                    replies: [...(item.replies ?? []), message],
                  };
                }
                return item;
              }),
            },
          };
        } else {
          return {
            ...prev,
            listMessagesForSpace: {
              ...prev?.listMessagesForSpace,
              items: [...prev?.listMessagesForSpace?.items!, message],
            },
          };
        }
      },
    });
  };

  const handleReply = (replyInfo: TThreadReply) => {
    setReply(replyInfo);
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
            replyState={reply}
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
