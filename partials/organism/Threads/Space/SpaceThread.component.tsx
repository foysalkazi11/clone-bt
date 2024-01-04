import { faCalendarDay, faEllipsisV } from "@fortawesome/pro-light-svg-icons";
import { Editor } from "@tiptap/react";
import { useAWSMutation, useAWSQuery } from "context/Apollo.context";
import { useUser } from "context/Auth.context";
import React, { useCallback, useEffect, useRef, useState } from "react";

import styles from "./SpaceThread.module.scss";
import { GET_SPACE_MESSAGES, POST_SPACE_MESSAGE, SUBCRIBE_SPACE_MESSAGE } from "@graphql/aws/Space.graphql";
import { useSpace } from "app/[space]/layout";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import Post from "@atomic/molecules/Post/Post.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { GetSpaceMessagesQuery } from "@type/aws/graphql";

const SpaceThread = ({ spaceId }) => {
  const { space } = useSpace();
  const { name, email, image } = useUser();

  const [height, setHeight] = useState(153);

  const hasScrolled = useRef(false);
  const chatbox = useRef<HTMLDivElement>(null);
  const bottom = useRef<HTMLDivElement>(null);
  // console.log(bottom);

  const { data, loading, fetchMore, subscribeToMore } = useAWSQuery<GetSpaceMessagesQuery>(GET_SPACE_MESSAGES, {
    variables: { spaceId, nextToken: "" },
    notifyOnNetworkStatusChange: true,
    onCompleted(data) {
      if (data.listMessagesForSpace.items.length > 0 && !hasScrolled.current && bottom.current?.scrollIntoView) {
        bottom?.current?.scrollIntoView();
        hasScrolled.current = true;
      }
    },
  });

  const [postMessage] = useAWSMutation(POST_SPACE_MESSAGE, {
    update(cache, { data }) {
      const cacheId = cache.identify(data.createMessage);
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
    if (chatbox.current.clientHeight === height) return;
    setHeight(chatbox.current.clientHeight);
    bottom?.current?.scrollIntoView();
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

  const handlePost = useCallback(
    async (editor: Editor, images: string[], saveImages: () => void) => {
      const post = editor.getJSON();
      const message = JSON.stringify(post);
      // const files = images.map((img) => img.url);
      editor.commands.clearContent();
      postMessage({
        variables: {
          spaceId,
          message: message,
          email,
          images: await saveImages(),
        },
        optimisticResponse: {
          createMessage: {
            _id: "TEMP_ID",
            content: message,
            createdAt: "2023-11-23T10:38:59.321Z",
            files: images,
            ownerEmail: email,
            spaceId: "6541fb2b6bb5c182179337d6",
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
    [email, image, name, postMessage, spaceId],
  );

  const handleSubscription = () => {
    subscribeToMore({
      document: SUBCRIBE_SPACE_MESSAGE,
      variables: { spaceId },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const message = subscriptionData.data?.onCreateMessageBySpaceId;

        // If the current user sends message in that case to cache update event occurs. One is onCreate another one is this. We are skipping if the current user sends message
        const alreadyExist = prev.listMessagesForSpace.items?.some((data) => data?._id === message?._id);
        if (alreadyExist) return prev;

        const newCache: GetSpaceMessagesQuery = {
          ...prev,
          listMessagesForSpace: {
            ...prev?.listMessagesForSpace,
            items: [...prev?.listMessagesForSpace.items, message],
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
          <Icon icon={faCalendarDay} size={20} color="#fd5109" /> {space?.name}
        </h3>
        <IconButton icon={faEllipsisV} variant="fade" />
      </div>
      <div style={{ height: `calc(100% - ${height}px)` }} className={styles.feed__content}>
        <img src="/background/banner.png" alt="Hero Image" className={styles.feed__hero} />
        {loading && <div style={{ height: 50 }}>Loading............</div>}
        {/* <div style={{ height: 50 }}>Loading............</div> */}

        <Posts posts={data?.listMessagesForSpace?.items} fetchMore={handleFetch} subscribe={handleSubscription} />
        <div ref={bottom} />
      </div>
      <div ref={chatbox} className={styles.feed__editor}>
        <MessageForm onClick={handlePost} onResize={handleResize} />
      </div>
    </div>
  );
};

interface PostsProps {
  posts: GetSpaceMessagesQuery["listMessagesForSpace"]["items"];
  fetchMore: () => void;
  subscribe: any;
}

const Posts = ({ posts, fetchMore, subscribe }: PostsProps) => {
  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");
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

  const openImage = (image: string) => {
    setImage(image);
    setShowImage(true);
  };

  return (
    <div className={styles.feed__posts}>
      <Modal show={showImage} hideModal={() => setShowImage(false)}>
        <img src={image} alt="" />
      </Modal>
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
            images={post.images as Image[]}
            onShowImage={openImage}
          />
        );
      })}
    </div>
  );
};

export default SpaceThread;
