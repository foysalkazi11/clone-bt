import React, { Fragment, useCallback, useRef, useState } from "react";
import { useApolloClient, useLazyQuery, useMutation, useQuery } from "@apollo/client";

import MessageForm, { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";
import Posts from "../partials/Posts.component";
import ThreadHeader from "../partials/ThreadHeader.component";

import { useSpace } from "hooks/useSpace";
import { GET_REPLIES, GET_SPACE_MESSAGES, POST_THREAD, SUBCRIBE_SPACE_MESSAGE } from "@graphql/thread.graphql";

import styles from "./SpaceThread.module.scss";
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
    async (content: MessageContent) => {
      await postMessage({
        variables: {
          input: {
            space: spaceId,
            ...content,
            ...replyId,
          },
        },
        optimisticResponse(vars) {
          return {
            createMessage: {
              _id: "REPLY_SPACE^^SPACE^^1709892376310^^000000200242be8e919e1ffe^^1709895015017^^00000020c9ed87cdf156fc73",
              space: "potential-individual",
              content:
                '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"13"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
              createdAt: "1709895015017",
              senderProfile: {
                _id: "65ac7e596192856279e252a4",
                displayName: "Wahid Hoque",
                image:
                  "https://dakuaid34b.execute-api.us-east-1.amazonaws.com/prod/img/blending/WhatsApp_Image_2023-12-22_at_1.05.09_AM(1).jpeg.webp",
                __typename: "UserProfile",
              },
              images: [],
              parentId: "SPACE^^1709892376310^^000000200242be8e919e1ffe",
              isPinned: null,
              totalReplies: 3,
              link: null,
              siblingMessage: null,
              __typename: "Message",
              replies: [],
            },
          };
        },
      });
      setReplyId({ parentId: "", replySiblingId: "" });
    },
    [postMessage, replyId, spaceId],
  );

  const handleSubscription = () => {
    // subscribeToMore({
    //   document: SUBCRIBE_SPACE_MESSAGE,
    //   variables: { space: spaceId },
    //   updateQuery: (prev, { subscriptionData }) => {
    //     if (!subscriptionData) return prev;
    //     if (!subscriptionData.data) return prev;
    //     const message = subscriptionData.data?.onCreateMessageBySpaceId;
    //     const alreadyExist = prev.listMessagesForSpace?.items?.some((data) => data?._id === message?._id);
    //     if (alreadyExist) return prev;
    //     const newCache = {
    //       ...prev,
    //       listMessagesForSpace: {
    //         ...prev?.listMessagesForSpace,
    //         items: [...prev?.listMessagesForSpace?.items!, message],
    //       },
    //     };
    //     return newCache;
    //   },
    // });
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

const DIRECT = {
  _id: "SPACE^^1709894606579^^00000020c9ed87cdf156fc72",
  space: "potential-individual",
  content:
    '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"wahid"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}',
  createdAt: "1709894606579",
  senderProfile: {
    _id: "65ac7e596192856279e252a4",
    displayName: "Wahid Hoque",
    image:
      "https://dakuaid34b.execute-api.us-east-1.amazonaws.com/prod/img/blending/WhatsApp_Image_2023-12-22_at_1.05.09_AM(1).jpeg.webp",
    __typename: "UserProfile",
  },
  images: [],
  parentId: "",
  isPinned: null,
  totalReplies: 0,
  link: null,
  siblingMessage: null,
  __typename: "Message",
  replies: [],
};
