"use client";
import MessageForm, {
  MessageContent,
} from "@atomic/molecules/Editor/Message/Message.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { useEffect, useRef, useState } from "react";
import styles from "./GroupStream.module.scss";
import { Streams } from "@atomic/organism/Streams/Streams.component";
import { PostSkeleton } from "@atomic/organism/Threads/Space/SpaceThread.component";
import Viewer, { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import useCopyMessage from "@atomic/organism/Threads/hooks/useCopyMessage";
import useDelete from "@atomic/organism/Threads/hooks/useDelete";
import usePinMessage from "@atomic/organism/Threads/hooks/usePin";
import usePostMessage from "@atomic/organism/Threads/hooks/usePost";
import useReaction from "@atomic/organism/Threads/hooks/useReaction";
import useSpaceMessage, { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { MessageOrderType, SpaceMessageInput } from "@type/graphql";
import usePagination from "@atomic/organism/Threads/hooks/usePagination";
import useSubscribe from "@atomic/organism/Threads/hooks/useSubscribe";
import {
  useParams,
  usePathname,
  useSearchParams,
  useRouter,
} from "next/navigation";
import generatePrivateMessage from "@atomic/molecules/Editor/Message/utils/generatePrivateMessage";
import OptionDrawer from "@atomic/organism/Threads/partials/Options.component";
import { Drawer } from "vaul";
import { useSpace } from "context/Space.context";
const GroupStream = () => {
  const {
    tenant = "",
    space = "",
    meetup = "",
    room = "",
  } = useParams<{
    tenant: string;
    space: string;
    meetup: string;
    room: string;
  }>();
  const searchParams = useSearchParams();
  const isRoom = room !== "room";
  const pathName = usePathname();
  const router = useRouter();
  const PMUserId = searchParams.get("PMUserId");
  const PMUserName = searchParams.get("PMUserName");
  const [showDrawer, setShowDrawer] = useState(false);
  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);

  const onHideDrawer = () => {
    setShowDrawer(false);
    setSelected(DEFAULT_SELECTED);
  };

  const variables: TSpaceMessageQuery = React.useMemo(
    () => ({
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space,
      meetId: meetup,
      room: isRoom ? room : "",
    }),
    [space, meetup, room, isRoom],
  );

  //   // Exposing imperative editor relevant methods
  //   const editorRef = useRef<EditorRef>(null);
  // Storing all the currently rendered messages
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});

  // Id of the last message of previously fetched list
  const prevPosition = useRef("");

  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    setSelected(DEFAULT_SELECTED);
  };

  //   const variables: TSpaceMessageQuery = {
  //     order: MessageOrderType.Ascending,
  //     nextToken: "",
  //     prevToken: "",
  //     space: space as string,
  //     mediaId: mediaId as string,
  //   };
  //   const { data: mediaData, loading: mediaLoading } = useGetAMediaData(
  //     mediaId as string,
  //   );

  const { data, loading, fetchMore, subscribeToMore } = useSpaceMessage(
    variables,
    true,
    () => {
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
  );
  const onSubscribe = useSubscribe(space, subscribeToMore);
  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const posts = data?.listMessagesForSpace?.items || [];

  // handle post reply
  const onReply = (post: TSelectedMessage, type?: "STATUS" | "MEET") => {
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
  // handle post reply
  // const handleReply = (post: TSelectedMessage) => {
  //   setSelected(post);
  //   editorRef.current?.setPlaceholder(
  //     `Reply ${post.parent?.senderInfo?.displayName}`,
  //   );
  //   editorRef.current?.focus();
  // };
  const modal = useModal();
  const onCopyMessage = useCopyMessage(editorRef);
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  // const onViewReplies = useReplies();
  const onPinMessage = usePinMessage();
  const handlePost = usePostMessage(
    handleReset,
    {
      selected,
      meetId: meetup,
      room: isRoom ? room : "",
    },
    variables,
  );

  const messagePostHandler = (content: MessageContent, editId: string) => {
    handlePost(content, editId);

    if (PMUserId && PMUserName) {
      router.push(pathName);
    }
  };

  useEffect(() => {
    if (space !== "home") onSubscribe();
  }, [space, onSubscribe]);

  const showPrivateMessage = React.useCallback(() => {
    if (PMUserId && PMUserName) {
      const content = generatePrivateMessage(PMUserId, PMUserName);
      if (!content) return;
      editorRef?.current?.setContent(content);
    }
  }, [PMUserId, PMUserName]);

  // Add a new effect to watch for editorRef.current changes
  useEffect(() => {
    const currentEditor = editorRef.current;
    if (currentEditor) {
      showPrivateMessage();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showPrivateMessage, editorRef?.current]);

  return (
    <Drawer.Root
      open={showDrawer}
      onClose={onHideDrawer}
      onRelease={onHideDrawer}
    >
      <Viewer {...modal} />
      {/* <Actionbar title="Stream" /> */}

      <div className={styles.streamPanelContainer__messagesContainer}>
        {loading && data?.listMessagesForSpace.prevToken && <PostSkeleton />}
        <div id="bottom" ref={bottomRef} />
        <Streams
          isComment
          streams={posts}
          selected={selected}
          streamsElements={postsRef.current}
          onModal={modal.onShow}
          onReplies={onReply}
          onViewReply={() => {}} //
          // onSubscribe={onSubscribe}//
          onDelete={onDeleteMessage}
          onReact={onReactMessage}
          onPinMessage={onPinMessage}
          onShowOptions={(message) => {
            setSelected({ parent: message, sibling: null });
            //  setShowDrawer(true);
          }}
          onEdit={(message) => {
            editorRef.current?.edit(message);
            setSelected({ parent: message, sibling: null });
          }}
        />
        <div id="top" ref={topRef} />
        {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />}
      </div>
      <div className={styles.streamPanelContainer__editor}>
        <MessageForm
          id="Editor"
          key="Thread"
          ref={editorRef}
          draftKeys={[tenant, space, room]}
          placeholder={`Message`}
          onClick={messagePostHandler}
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

export default GroupStream;
