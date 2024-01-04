import { faCalendarDays, faPager, faTableCellsLarge } from "@fortawesome/pro-light-svg-icons";
import Image from "@tiptap/extension-image";
import EditorLink from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { Editor, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useAWSQuery } from "context/Apollo.context";
import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";
import routes from "routes";

import styles from "./FeedThread.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import Post from "@atomic/molecules/Post/Post.component";
import { GET_GLOBAL_FEED, SUBSCRIBE_GLOBAL_FEED } from "@graphql/aws/Feed.graphql";
import { GetGlobalFeedQuery } from "@type/aws/graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";

const FeedThread = () => {
  const [height, setHeight] = useState(253);

  const hasScrolled = useRef(false);
  const chatbox = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      EditorLink.configure({
        openOnClick: false,
      }),
      Image,
    ],
    autofocus: true,
    content: ``,
  });

  const { data, loading, fetchMore, subscribeToMore } = useAWSQuery<GetGlobalFeedQuery>(GET_GLOBAL_FEED, {
    variables: { nextToken: "" },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (data.listMessagesForAllSpace.items.length > 0 && !hasScrolled.current) {
        bottom.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const handleResize = () => {
    if (chatbox.current.clientHeight === height) return;
    setHeight(chatbox.current.clientHeight + 110);
    bottom.current?.scrollIntoView();
  };

  const handleFetch = useCallback(async () => {
    if (data?.listMessagesForAllSpace?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listMessagesForAllSpace?.nextToken,
        },
      });
    }
  }, [data, fetchMore]);

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBSCRIBE_GLOBAL_FEED,
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageByAllSpace;

        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForAllSpace.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;

        const newCache = {
          ...prev,
          listMessagesForAllSpace: {
            ...prev?.listMessagesForAllSpace,
            items: [...prev?.listMessagesForAllSpace.items, message],
          },
        };

        return newCache;
      },
    });
  };

  return (
    <div className={styles.feed}>
      <div className={styles.menu}>
        <div className={styles.menu__filter} />
        <div className={styles.tabMenu}>
          <Link href={routes.spaces.feeds}>
            <Icon icon={faPager} size={16} /> Feed
          </Link>
          <Link href={routes.spaces.joined}>
            Card <Icon icon={faTableCellsLarge} size={16} />
          </Link>
        </div>
        <Link href={routes.spaces.discovery} className={styles.menu__button}>
          <Icon icon={faCalendarDays} size={16} />
          Discovery
        </Link>
      </div>
      <div style={{ height: `calc(100vh - ${height}px)` }} className={styles.feed__content}>
        {loading && <div style={{ height: 50 }}>Loading............</div>}
        <Posts
          editor={editor}
          posts={data?.listMessagesForAllSpace?.items}
          fetchMore={handleFetch}
          subscribe={handleSubscription}
        />
        <div ref={bottom} />
      </div>
      <div ref={chatbox} className={styles.feed__editor}>
        <MessageForm onClick={() => {}} onResize={handleResize} />
      </div>
    </div>
  );
};

interface PostsProps {
  editor: Editor;
  posts: GetGlobalFeedQuery["listMessagesForAllSpace"]["items"];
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
            space={post.space?.name}
          />
        );
      })}
    </div>
  );
};

export default FeedThread;
