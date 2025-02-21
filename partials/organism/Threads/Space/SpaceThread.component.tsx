"use client";
import React, { useEffect, useRef, useState } from "react";
import { Drawer } from "vaul";
import ThreadHeader from "../partials/Header.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { useSpace } from "context/Space.context";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { useParams, useSearchParams } from "next/navigation";
import { HubMessageFilterTypeEnum, MessageOrderType } from "@type/graphql";
import usePost from "../hooks/usePost";
import useDelete from "../hooks/useDelete";
import useReaction from "../hooks/useReaction";
import useCopyMessage from "../hooks/useCopyMessage";
import styles from "./SpaceThread.module.scss";
import usePagination from "../hooks/usePagination";
import useSubscribe from "../hooks/useSubscribe";
import usePinMessage from "../hooks/usePin";
import OptionDrawer from "../partials/Options.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { MessageParams } from "../types";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Viewer from "@atomic/molecules/Docviewer/Viewer.component";
import { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import { useRoom } from "context/Room.context";
import { useQuery } from "@apollo/client";
import {
  GET_SPACE_MESSAGES,
  SUBSCRIBE_HUB_MESSAGE,
} from "@graphql/thread.graphql";
import { Streams } from "@atomic/organism/Streams/Streams.component";
import { getTenantImage } from "configs/images";
import Picture from "@atomic/atoms/Picture.component";

type TSpaceThread = {
  showThreadHeader?: boolean;
  showBanner?: boolean;
};

const SpaceThread = ({
  showThreadHeader = true,
  showBanner = true,
}: TSpaceThread) => {
  const { profile = "", tenant } = useParams<MessageParams>();

  const searchParams = useSearchParams();
  const memberId = searchParams.get(SearchParams.MEMBER_ID) ?? "";
  const memberName = searchParams.get(SearchParams.MEMBER_NAME) ?? "";
  const messagePointer = searchParams.get(SearchParams.MESSAGE_POINTER) ?? "";

  const hubMessageFilterType =
    (searchParams
      .get(SearchParams.MESSAGE_TYPE)
      ?.toUpperCase() as HubMessageFilterTypeEnum) ??
    HubMessageFilterTypeEnum.All;

  const { id, space, isHome } = useSpace();
  const {
    roomSlug,
    isRoom,
    name: roomName,
    discoveryImage: discoveryImageRoom,
  } = useRoom();

  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);
  // Container for the message list
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  // Storing all the currently rendered messages
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});
  // const initialFetch = useRef(true);

  // Id of the last message of previously fetched list
  const prevPosition = useRef("");

  const variables = {
    order: MessageOrderType.Ascending,
    nextToken: "",
    prevToken: "",
    space: id,
    room: roomSlug,
    user: memberId,
    messageId: messagePointer,
    receiver: memberName !== "" ? profile : "",
    hubMessageFilterType,
  };

  console.log(hubMessageFilterType);

  const { data, loading, fetchMore, subscribeToMore, client } = useQuery(
    GET_SPACE_MESSAGES,
    {
      variables,
      notifyOnNetworkStatusChange: true,
      onCompleted(data) {
        /**
         * To navigate to the pointed message at the first page render
         * After displaying the message by scrollIntoView from the first page the pagination should work as it is
         * From the second page initialFetch should be set to false so that message is not pointed again on each fetch
         **/
        if (data.listMessagesForSpace.isFirstPage && messagePointer) {
          postsRef.current[messagePointer].style.backgroundColor = "#fff8f6";
          postsRef.current[messagePointer]?.scrollIntoView({
            behavior: "auto",
            block: "center",
          });
          return;
        }

        /**
         * When we fetch message list by messagePointer, while fetching prevPage by prevToken then problem occurs
         * It keeps fetching until to the last position of the list
         * We want to restrict that, It should fetch one page at a time unless we reach the last position
         */
        if (prevPosition.current) {
          postsRef.current[prevPosition.current]?.scrollIntoView({
            behavior: "instant",
            block: "end",
          });
        }
      },
    },
  );

  const [hero, setHero] = useState(true);
  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [topElement, setTopElement] = useState<number | null>(null);

  const onSubscribe = useSubscribe(id, subscribeToMore);
  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const posts = data?.listMessagesForSpace.items || [];

  const onReply = (post: TSelectedMessage, type?: "STATUS" | "MEET") => {
    if (isHome) {
      setShowEditor(true);
    }
    setSelected(post);
    editorRef.current?.focus();

    const message = post.sibling || post.parent;
    switch (type) {
      case "MEET":
        editorRef.current?.setPlaceholder(
          `Message on "${message?.meetInfo?.name}"`,
        );
        break;
      default:
        editorRef.current?.setPlaceholder(
          `Reply ${message?.senderInfo?.displayName}`,
        );
        break;
    }
  };
  const onViewReplies = (parentId: string) => {
    fetchMore({
      variables: {
        order: MessageOrderType.Descending,
        parentId,
      },
    }).then(({ data }) => {
      client.cache.modify({
        id: `Message:${parentId}`,
        fields: {
          replies(latestReplies = [], { toReference }) {
            if (!data || !data?.listMessagesForSpace) return latestReplies;

            const prevReplies = data.listMessagesForSpace.items.map((message) =>
              toReference(message),
            );
            return prevReplies;
          },
        },
      });
    });
  };

  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    setSelected(DEFAULT_SELECTED);
  };

  const onCopyMessage = useCopyMessage(editorRef);
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  const onPinMessage = usePinMessage();
  const onPostMessage = usePost(
    handleReset,
    {
      selected,
      receiver: profile,
      memberId,
      messagePointer,
    },
    variables,
  );

  const modal = useModal();
  const onHideDrawer = () => {
    setShowDrawer(false);
    setSelected(DEFAULT_SELECTED);
  };

  useEffect(() => {
    // if (id !== "home") onSubscribe();
    onSubscribe();
  }, [id, onSubscribe]);

  const onFeedScroll = () => {
    setHero(false);
    // if (!wrapperRef.current) return;
    // const listItems = Array.from(
    //   wrapperRef.current.children,
    // ) as HTMLDivElement[];
    // const scrollTop = wrapperRef.current.scrollTop;

    // let closestElementIndex: number | null = null;
    // let closestDistance = Infinity;

    // // Iterate through list items and find the one closest to the top
    // for (let i = 0; i < listItems.length; i++) {
    //   const item = listItems[i];
    //   const itemTop = item.offsetTop - scrollTop;

    //   // Find the item that is closest to the top of the scrollable container
    //   if (itemTop >= 0 && itemTop < closestDistance) {
    //     closestElementIndex = i;
    //     closestDistance = itemTop;
    //   }
    // }

    // if (closestElementIndex !== null) {
    //   setTopElement(closestElementIndex); // Update the topmost element
    // }
  };

  const banner = React.useMemo(() => {
    let url = "";
    if (isHome) {
      url = getTenantImage("hub", tenant, { domain: true });
    } else if (!isHome && id && !isRoom) {
      url = space.banner || "";
    } else if (isRoom) {
      url = discoveryImageRoom || "";
    }

    return url;
  }, [isHome, isRoom, id, space.banner, discoveryImageRoom, tenant]);

  return (
    <Drawer.Root
      open={showDrawer}
      onClose={onHideDrawer}
      onRelease={onHideDrawer}
    >
      <Viewer {...modal} />
      {/* {showThreadHeader && <ThreadHeader memberName={memberName} />} */}

      {/* {showBanner && !profile && hero && banner && (
        <div className={styles.feed__imageBox}>
          <div
            className={styles.feed__imageBlurBox}
            style={{
              backgroundImage: `url(${banner})`,
            }}
          />

          <Picture
            src={banner}
            alt="Hero Image"
            className={styles.feed__hero}
            onLoads={(img) => {
              if (img) {
                img.src = banner;
                img.style.display = "block";
              }
            }}
            onErrors={(img) => {
              if (img) {
                img.style.display = "none";
              }
            }}
          />
        </div>
      )} */}
      {/* <span className={styles.feed__date}>Mon, Aug 28</span> */}
      <div
        ref={wrapperRef}
        className={styles.feed__content}
        onScroll={onFeedScroll}
      >
        {loading && data?.listMessagesForSpace.prevToken && <PostSkeleton />}
        <div id="bottom" ref={bottomRef} />
        <Streams
          selected={selected}
          streams={posts}
          streamsElements={postsRef.current}
          onModal={modal.onShow}
          onReplies={onReply}
          onViewReply={onViewReplies}
          onSubscribe={onSubscribe}
          onDelete={onDeleteMessage}
          onReact={onReactMessage}
          onPinMessage={onPinMessage}
          onEdit={(message) => {
            editorRef.current?.edit(message);
            setSelected({ parent: message, sibling: null });
          }}
          onShowOptions={(message) => {
            setSelected({ parent: message, sibling: null });
            setShowDrawer(true);
          }}
        />
        <div id="top" ref={topRef} />
        {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />}
      </div>
      {/* <div
          className={`${styles.feed__editor} ${isHome ? styles.feed__editor__hub : ""} ${showEditor ? styles.feed__editor__active : ""}`}
        >
          <MessageForm ref={editorRef} onClick={onPostMessage} />
        </div> */}

      <div className={`${styles.feed__editor}`}>
        <MessageForm
          id="Editor"
          key="Thread"
          ref={editorRef}
          draftKeys={[tenant, space.slug, roomSlug]}
          placeholder={`Message ${roomName || space.name} `}
          onClick={onPostMessage}
        />
      </div>
      <OptionDrawer
        selected={selected}
        onHide={onHideDrawer}
        onCopyText={onCopyMessage}
        onDelete={onDeleteMessage}
        onPinMessage={onPinMessage}
        onReply={onReply}
        onReact={onReactMessage}
        onEdit={(message) => editorRef.current?.edit(message)}
      />
    </Drawer.Root>
  );
};

export default SpaceThread;

export const PostSkeleton = () => {
  return [...new Array(1)].map((_, index) => (
    <div key={index} className={styles.postSkeleton}>
      <div className={styles.postSkeleton__image}>
        <Skeleton circle width={40} height={40} />
      </div>
      <div className={styles.postSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  ));
};

// on subscribe create new meetup
// const { data: createNewMeetupData } = useSubscription(
//   SUBSCRIBE_CREATE_NEW_MEETUP,
//   {
//     variables: {
//       tenantId: tenant as string,
//       space: spaceId === "home" ? "" : (spaceId as string),
//       room: room === "room" ? "" : (room as string),
//     },
//     onData: ({ client, data }) => {
//       console.log({ onData: data });

//       if (data.data?.onCreateNewMeetup) return;
//       const message = data.data?.onCreateNewMeetup;
//       if (message) {
//         const isMyMessage = message.senderId === id;
//         if (isMyMessage) return;
//         console.log({ message });

//         //addMessageToThread(cache, data?.createMessage);
//         handleToUpdateCacheMessage(client.cache, message);
//       }
//     },
//     onComplete: () => {
//       console.log("Create new Meetup subScription create successfully");
//     },
//   },
// );
