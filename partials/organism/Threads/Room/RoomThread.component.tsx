import { faCalendarDay, faEllipsisV, faUserPlus } from "@fortawesome/pro-light-svg-icons";
import { Editor } from "@tiptap/react";
import { useAWSMutation, useAWSQuery } from "context/Apollo.context";
import { useUser } from "context/Auth.context";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useRef, useState } from "react";

import styles from "./RoomThread.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Post from "@atomic/molecules/Post/Post.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { GET_ROOM_THREAD, POST_ROOM_THREAD } from "@graphql/aws/Room.graphql";
import { SUBCRIBE_SPACE_MESSAGE } from "@graphql/aws/Space.graphql";
import {
  GetRoomThreadsQuery,
  GetRoomThreadsQueryVariables,
  PostRoomFeedMutation,
  PostRoomFeedMutationVariables,
} from "@type/aws/graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";

const RoomThreadPG = () => {
  // const roomId = "6544d078ea4bbc6600a83e0d";
  // const spaceId = "6541fb2b6bb5c182179337d6";
  const router = useRouter();

  const roomId = (router.query?.room as string) || "";
  const spaceId = (router.query?.space as string) || "";
  const { name, email, image } = useUser();

  const [height, setHeight] = useState(143);

  const hasScrolled = useRef(false);
  const chatbox = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  const { data, loading, fetchMore, subscribeToMore } = useAWSQuery<GetRoomThreadsQuery, GetRoomThreadsQueryVariables>(
    GET_ROOM_THREAD,
    {
      variables: { spaceId, roomId, nextToken: "" },
      notifyOnNetworkStatusChange: true,
      onCompleted(data) {
        if (data.listMessagesForRoom.items.length > 0 && !hasScrolled.current) {
          bottom.current?.scrollIntoView();
          hasScrolled.current = true;
        }
      },
    },
  );

  const [postMessage] = useAWSMutation<PostRoomFeedMutation, PostRoomFeedMutationVariables>(POST_ROOM_THREAD, {
    update(cache, { data }) {
      const cacheId = cache.identify(data.createMessage);
      cache.modify({
        fields: {
          listMessagesForRoom: (prevMessages = [], { toReference }) => ({
            ...prevMessages,
            items: [...prevMessages.items, toReference(cacheId)],
          }),
        },
      });
    },
  });

  const handleResize = () => {
    if (chatbox.current.clientHeight === height) return;
    setHeight(chatbox.current.clientHeight);
    bottom.current?.scrollIntoView();
  };

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForRoom?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForRoom?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handlePost = useCallback(
    async (editor: Editor) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);
      editor.commands.clearContent();
      postMessage({
        variables: {
          spaceId,
          roomId,
          message: message,
          email,
        },
        optimisticResponse: {
          createMessage: {
            _id: `${Math.random() + Math.random()}`,
            content: message,
            createdAt: "2023-11-23T10:38:59.321Z",
            ownerEmail: email,
            spaceId,
            owner: {
              displayName: name,
              firstName: "",
              image: image,
              lastName: "",
            },
            __typename: "Message",
          },
        },
      });
      bottom.current.scrollIntoView({ behavior: "smooth", block: "end" });
    },
    [email, image, name, postMessage, roomId, spaceId],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { spaceId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForRoom.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;

        const newCache: GetRoomThreadsQuery = {
          ...prev,
          listMessagesForRoom: {
            ...prev?.listMessagesForRoom,
            items: [...prev?.listMessagesForRoom.items, message],
          },
        };

        return newCache;
      },
    });
  };

  return (
    <div className={styles.feed}>
      <div className={styles.feed__header}>
        <h3>
          <Icon icon={faCalendarDay} size={20} color="#fd5109" /> {data?.listMessagesForRoom.room.name}
        </h3>
        <Menu
          items={[
            {
              icon: faUserPlus,
              title: "Invite",
              url: `/spaces/${spaceId}/rooms/invite/?room=${roomId}`,
            },
          ]}
        >
          <IconButton icon={faEllipsisV} variant="fade" />
        </Menu>
      </div>
      <div style={{ height: `calc(100% - ${height}px)` }} className={styles.feed__content}>
        {loading && <div style={{ height: 50 }}>Loading............</div>}
        <Posts posts={data?.listMessagesForRoom?.items} fetchMore={handleFetch} subscribe={handleSubscription} />
        <div ref={bottom} />
      </div>
      <div ref={chatbox} className={styles.feed__editor}>
        <MessageForm onClick={handlePost} onResize={handleResize} />
      </div>
    </div>
  );
};

interface PostsProps {
  posts: GetRoomThreadsQuery["listMessagesForRoom"]["items"];
  fetchMore: () => void;
  subscribe: any;
}

const Posts = ({ posts, fetchMore, subscribe }: PostsProps) => {
  const observer = useIntersectionObserver(fetchMore);

  const ref = useRef(false);
  useEffect(() => {
    // We set setTimeout becuase of apollo error
    setTimeout(() => {
      if (!ref.current) {
        subscribe();
        ref.current = true;
      }
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={styles.feed__posts}>
      {posts?.map((post, index) => {
        return (
          <Post
            key={post._id}
            postRef={index === 0 ? observer : null}
            id={post._id}
            name={post?.owner?.displayName}
            picture={post.owner?.image}
            timestamp={post?.createdAt}
            message={post.content}
          />
        );
      })}
    </div>
  );
};

export default RoomThreadPG;
