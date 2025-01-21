"use client";
import React, { useMemo, useRef, useState } from "react";
import { Drawer } from "vaul";

import MessageForm from "@atomic/molecules/Editor/Message/Message.component";

import { useSpace } from "context/Space.context";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import { useTenant } from "context/Tenant.context";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { useParams, useSearchParams } from "next/navigation";
import {
  AdminMessageFilter,
  AdminMessageQuery,
  AdminMessageQueryVariables,
  DirectMessageQueryVariables,
  MessageOrderType,
} from "@type/graphql";

import styles from "../index.module.scss";

import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Viewer from "@atomic/molecules/Docviewer/Viewer.component";

import { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import { useRoom } from "context/Room.context";
import { useQuery } from "@apollo/client";
import { Streams } from "@atomic/organism/Streams/Streams.component";

import OptionDrawer from "@atomic/organism/Threads/partials/Options.component";
import {
  GET_ADMIN_STREAM,
  GET_MESSAGE_STREAM,
} from "@graphql/direct-message.graphql";
import usePost from "../hooks/usePost";
// import useDelete from "./hooks/useDelete";
// import usePost from "./hooks/usePost";

interface MessageThreadProps {
  editor?: boolean;
  conversation?: string;
  /** If we want to show only the reply conversation as parent */
  parentConversation?: string;
  /** Default selected message for handling message as parent */
  defaultSelected?: TSelectedMessage;
  /** Filter by Invite Ids */
  invites: string[];
  filter: AdminMessageFilter;
}
const MessageThread = (props: MessageThreadProps) => {
  const { invites, conversation, defaultSelected, filter } = props;
  const searchParams = useSearchParams();
  const { meetup = "", profile = "" } = useParams();

  const memberId = searchParams.get(SearchParams.MEMBER_ID) ?? "";
  const messagePointer = searchParams.get(SearchParams.MESSAGE_POINTER) ?? "";

  const { id, isHome } = useSpace();
  const { roomSlug } = useRoom();

  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);
  // Container for the message list
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  // Storing all the currently rendered messages
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});
  // const initialFetch = useRef(true);

  // Id of the last message of previously fetched list
  const prevPosition = useRef("");

  const [selected, setSelected] = useState(DEFAULT_SELECTED);

  const conversationId =
    conversation || searchParams.get("chatId") || (profile as string) || "";

  const variables = useMemo(() => {
    const variables: AdminMessageQueryVariables = {
      space: "home",
      nextToken: "",
      prevToken: "",
      order: MessageOrderType.Ascending,
      room: roomSlug,
      chatId: conversationId,
      parentId: defaultSelected?.parent?._id || "",
      filter: {
        inviteIds: invites,
      },
    };
    return variables;
  }, [conversationId, defaultSelected?.parent?._id, invites, roomSlug]);

  const { data, loading, fetchMore, subscribeToMore, client } = useQuery(
    GET_ADMIN_STREAM,
    {
      variables: variables,
      // skip: variables.filter?.inviteIds?.length === 0,
      // skip: variables.chatId === "" && variables.parentId === "",
      notifyOnNetworkStatusChange: true,
      onCompleted(data) {
        if (defaultSelected) {
          setSelected(defaultSelected);
        }
        /**
         * To navigate to the pointed message at the first page render
         * After displaying the message by scrollIntoView from the first page the pagination should work as it is
         * From the second page initialFetch should be set to false so that message is not pointed again on each fetch
         **/
        if (data.listAdminMessages.isFirstPage && messagePointer) {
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

  const [showDrawer, setShowDrawer] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  // const { topRef, bottomRef } = usePagination(
  //   data!,
  //   loading,
  //   fetchMore,
  //   prevPosition,
  // );

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  const posts = data?.listAdminMessages.items || [];

  const onReply = (post: TSelectedMessage) => {
    if (isHome) {
      setShowEditor(true);
    }
    setSelected(post);
    editorRef.current?.setPlaceholder(
      `Reply ${post.parent?.senderInfo?.displayName}`,
    );
    editorRef.current?.focus();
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
            if (!data || !data?.listAdminMessages) return latestReplies;

            const prevReplies = data.listAdminMessages.items.map((message) =>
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

  // const onDeleteMessage = useDelete();
  const onPostMessage = usePost(handleReset, {
    selected,
    invites,
    filter,
  });

  const modal = useModal();
  const onHideDrawer = () => {
    setShowDrawer(false);
    setSelected(DEFAULT_SELECTED);
  };

  return (
    <div className={styles.thread}>
      <div className={styles.thread__container}>
        <Drawer.Root
          open={showDrawer}
          onClose={onHideDrawer}
          onRelease={onHideDrawer}
        >
          <Viewer {...modal} />
          <div ref={wrapperRef} className={styles.feed__content}>
            {loading && data?.listAdminMessages.prevToken && <PostSkeleton />}
            <div id="bottom" ref={bottomRef} />
            <Streams
              selected={selected}
              // @ts-ignore
              streams={posts}
              streamsElements={postsRef.current}
              onModal={modal.onShow}
              onReplies={onReply}
              onViewReply={onViewReplies}
              // onSubscribe={onSubscribe}
              // onDelete={onDeleteMessage}
              onEdit={(message) => {
                editorRef.current?.edit(message);
                setSelected({ parent: message, sibling: null });
              }}
              onShowOptions={(message) => {
                setSelected({ parent: message, sibling: null });
                setShowDrawer(true);
              }}
              viewFrom="admin"
            />
            <div id="top" ref={topRef} />
            {loading && data?.listAdminMessages.nextToken && <PostSkeleton />}
          </div>
          {invites.length > 0 && (
            <div className={`${styles.feed__editor}`}>
              <MessageForm ref={editorRef} onClick={onPostMessage} />
            </div>
          )}

          <OptionDrawer
            selected={selected}
            onHide={onHideDrawer}
            onCopyText={() => {}}
            onDelete={() => "onDelete"}
            onPinMessage={() => {}}
            onReply={onReply}
            onReact={() => {}}
            onEdit={(message) => editorRef.current?.edit(message)}
          />
        </Drawer.Root>
      </div>
    </div>
  );
};

export default MessageThread;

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
