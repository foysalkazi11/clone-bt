import {
  DirectMessageFragment,
  MeetupTypeEnum,
  MessageFragment,
} from "@type/graphql";
import { Fragment, useEffect } from "react";
import Post, {
  PostProps,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";

import styles from "./Streams.module.scss";
import { parseISO, isSameDay, format, isToday, isYesterday } from "date-fns";
import PostForMeet from "@atomic/molecules/Post/postForMeet/PostForMeet.component";
import AccessStatus from "@atomic/molecules/Post/AccessStatus/AccessStatus.component";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import PostForMeeting from "@atomic/molecules/Post/postForMeet/PostForMeeting.component";

export type MessageViewFrom = "client" | "admin";

export interface StreamsProps extends PostProps {
  /** Selected message */
  selected?: TSelectedMessage;
  /** List of messages */
  streams: (MessageFragment & DirectMessageFragment)[];
  /** HTML List for all the rendered posts */
  streamsElements?: { [key: string]: HTMLDivElement };
  /** Handler for subscribing to a stream */
  onSubscribe?: () => void;
  /** Handler for replying to a post */
  onReplies: (id: TSelectedMessage, type?: "STATUS" | "MEET") => void;
  /** Handler for viewing all the replies */
  onViewReply?: (id: string) => void;
  /** message view from client or admin */
  viewFrom?: MessageViewFrom;
  /** Render messages as DM bubbles (left/right, self vs other) */
  isDm?: boolean;
}

const STACKING_WINDOW_MS = 5 * 60 * 1000; // 5 minutes

export const Streams = (props: StreamsProps) => {
  const {
    streams,
    streamsElements = {},
    onSubscribe,
    selected,
    onReplies,
    onViewReply,
    viewFrom = "client",
    isDm = false,
    ...methods
  } = props;

  useEffect(() => {
    if (onSubscribe) onSubscribe();
  });

  const { isNotShowUserMessage } = useUserRoleAccess();

  if (isNotShowUserMessage) {
    return <NotShowMessage />;
  }

  return streams.map((stream, index) => {
    const { _id, replies, totalReplies } = stream;

    let date: string | null = null;
    const createdAt = parseISO(stream.createdAt);
    const prevStream = streams[index + 1];
    if (prevStream) {
      const prevStreamDate = parseISO(prevStream?.createdAt);
      if (createdAt && !isSameDay(prevStreamDate, createdAt)) {
        if (isToday(createdAt)) date = "Today";
        else if (isYesterday(createdAt)) date = "Yesterday";
        else date = format(createdAt, "EEE, MMM d");
      }
    } else {
      date = format(createdAt, "EEE, MMM d");
    }

    // Same-sender stacking: suppress avatar/name when consecutive messages from the same
    // sender arrive within a 5-minute window with no date break or structural content.
    const nextStream = streams[index - 1]; // list is newest-first; next rendered = index - 1
    const isStacked =
      !date &&
      !!nextStream &&
      nextStream.senderId === stream.senderId &&
      !stream.meetInfo &&
      !stream.inviteInfo &&
      !stream.parentId &&
      Math.abs(createdAt.getTime() - parseISO(nextStream.createdAt).getTime()) <
        STACKING_WINDOW_MS;

    return (
      <Fragment key={_id}>
        <div
          //@ts-ignore
          ref={(element) => (streamsElements[_id!] = element!)}
          style={{
            background:
              selected?.sibling === null && stream._id === selected?.parent?._id
                ? "#fff8f6"
                : "var(--background-light)",
          }}
        >
          {stream.inviteInfo ? (
            <AccessStatus
              onModal={methods?.onModal}
              isReply={methods?.isReply}
              isComment={methods?.isComment}
              message={stream}
              onReply={() => onReplies({ parent: stream, sibling: null })}
              viewFrom={viewFrom}
              // onEdit={methods.onEdit}
              // onDelete={methods.onDelete}
            />
          ) : stream.meetInfo &&
            //@ts-ignore
            stream.meetInfo?.meetupType !== MeetupTypeEnum.Meeting &&
            !stream?.parentId ? (
            <PostForMeet
              {...stream}
              {...methods}
              onReply={() =>
                onReplies({ parent: stream, sibling: null }, "MEET")
              }
            />
          ) : stream.meetInfo &&
            //@ts-ignore
            stream.meetInfo?.meetupType === MeetupTypeEnum.Meeting &&
            stream?.chatId &&
            !stream?.parentId ? (
            <PostForMeeting
              onModal={methods?.onModal}
              isReply={methods?.isReply}
              isComment={methods?.isComment}
              message={stream}
              onReply={() => onReplies({ parent: stream, sibling: null })}
              viewFrom={viewFrom}
              // onEdit={methods.onEdit}
              // onDelete={methods.onDelete}
            />
          ) : (
            <Post
              {...stream}
              {...methods}
              hideHeader={isStacked}
              isDm={isDm}
              onReply={() => onReplies({ parent: stream, sibling: null })}
            />
          )}

          {/* To view all reply */}
          {totalReplies! > 0 && (
            <button
              className={styles.streams__view_replies}
              onClick={() => {
                if (replies && replies?.length < totalReplies!)
                  onViewReply!(_id!);
              }}
            >
              <span>{totalReplies}</span>
            </button>
          )}
          {/* To render replies */}
          {replies &&
            replies.length > 0 &&
            replies.map((reply) => (
              <div
                key={reply._id}
                style={{
                  background:
                    reply._id === selected?.sibling?._id ? "#fff8f6" : "none",
                }}
              >
                <Post
                  key={reply._id}
                  isReply
                  {...reply}
                  {...methods}
                  isDm={isDm}
                  onReply={() => onReplies({ parent: stream, sibling: reply })}
                />
              </div>
            ))}
        </div>
        {date && <span className={styles.streams__date}>{date}</span>}
      </Fragment>
    );
  });
};

export const NotShowMessage = ({ message }: { message?: string }) => {
  return (
    <div className="text-center text-sm text-gray-500 h-dvh flex items-center justify-center">
      {message || "loading..."}
    </div>
  );
};
