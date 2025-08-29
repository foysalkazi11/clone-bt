import { format, parseISO } from "date-fns";
import React, { Fragment } from "react";
import styles from "./PostForMeet.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faThumbTack,
  faReply,
  faEdit,
  faTrash,
  faEllipsis,
  faFolders,
  faMessagePen,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faCalendarClock,
  faCameraWeb,
  faCirclePlay,
  faPlay,
  faThumbTack as faThumbTackSolid,
} from "@fortawesome/pro-solid-svg-icons";
import useEditorContent from "hooks/utils/useEditorContent";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
// import EmojiKeyboard, { Emojis } from "./partials/Emoji";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { useUser } from "context/Auth.context";
import { EmojiClickData } from "emoji-picker-react";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import { MessageParams } from "@atomic/organism/Threads/types";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import TippyTooltip from "library/tippy";
import { formatDateDetails } from "utils/date/formateDate";

import { useSpace } from "context/Space.context";
import { usePanel } from "context/Panel.context";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  BasicMeetup,
  ContentFragment,
  MeetStatusEnum,
  MeetupTypeEnum,
} from "@type/graphql";
// import Content from "../Content/Content.component";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import getDateAgo from "utils/date/getDateAgo";
import EmojiKeyboard, { Emojis } from "../partials/Emoji";
import Content from "../../Content/Content.component";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import notification from "library/notification";
import { useRoom } from "context/Room.context";
import getUserName from "utils/string/userName";
import { calculateTimeDuration } from "utils/date/calculateTimeDuration";
import { useChangeMeetupPermalinkTitle } from "hooks/interface/meet/useChangeMeetupPermalinkTitle";
import { AVMeetup } from "@av-meetup-core/types";
import { AVMeetupType } from "@av-meetup-core/enums/meetup-type";

export type TSelectedMessage = {
  parent: Message | null;
  sibling: Message | null;
};

export const DEFAULT_SELECTED: TSelectedMessage = {
  /** Main message / Parent message */
  parent: null,
  /** Reply message */
  sibling: null,
};

export interface PostProps extends Message {
  /** If the post is a comment */
  isComment?: boolean;
  /** If the post is a reply */
  isReply?: boolean;
  /** To track the last post */
  postRef?: any;
  /** To show action menu */
  hasActions?: boolean;
  /** To show the date of the post */
  sameDay?: boolean;
  /** Handler for opening file or image in modal */
  onModal?: (context: ContentFragment) => void;
  /** Handler for replying to a post */
  onReply?: () => void;
  /** Handler for displaying menu on mobile version */
  onShowOptions?: (message: Message) => void;
  /** Handler to pin message */
  onPinMessage?: (message: Message) => void;
  /** Handler to edit message */
  onEdit?: (message: Message) => void;
  /** Handler to delete message */
  onDelete?: (id: string, space: string) => void;
  /** Handler to react to message */
  onReact?: (id: string, emoji: Partial<EmojiClickData>) => void;
}

const PostForMeet = (props: PostProps) => {
  const {
    isReply,
    isComment,
    sameDay,
    postRef,
    hasActions = true,
    onModal = () => {},
    onReply,
    onShowOptions,
    onPinMessage = () => {},
    onEdit = () => {},
    onDelete = () => {},
    onReact = () => {},
    ...message
  } = props;

  const {
    _id,
    senderInfo,
    replySiblingParentId,
    spaceInfo,
    createdAt,
    content,
    isPinned,
    links,
    emojis,
    inheritance,
    mediaId,
    blogInfo,
    files,
    meetInfo,
    receiverInfo,
    chatId,
    roomInfo,
  } = message;

  const params = useParams<MessageParams>();
  const searchParams = useSearchParams();
  const profile = params.profile || searchParams.get("profile");
  const changePermalinkMeetName = useChangeMeetupPermalinkTitle();

  const { id: userId } = useUser();
  // console.log({ meetInfo, senderInfo, spaceInfo });

  const { navigate } = usePanel();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const output = useEditorContent(content!);
  const { isRoom } = useRoom();

  const handleJoinMeet = React.useCallback(
    async (
      meetupInfo: BasicMeetup,
      receiverInfo: UserProfile,
      chatId: string,
      roomInfo?: Message["roomInfo"],
    ) => {
      if (!meetupInfo?.meetId)
        return notification("error", "No meetup found !!!");
      let streamRoute = "";
      const isRoomSlug = roomInfo?.slug !== "";

      if (meetupInfo?.meetupType === MeetupTypeEnum.Meet) {
        streamRoute = toSpace({
          space: "home",
          page: routes.library.messages,
          extension: [chatId || "", "conversation", "mirror"],
          queryParams: {
            meetup: meetupInfo?.meetId || "",
          },
        });
      } else {
        streamRoute = toSpace(
          {
            space: spaceInfo?.slug,
            page: "meetups",
            extension: ["mirror", meetupInfo?.meetId],
            room: roomInfo?.slug || "",
          },
          isRoomSlug,
        );
      }

      router.push(streamRoute);
    },
    [router, toSpace, spaceInfo?.slug],
  );

  let touchTimer: any;
  const onTouchStart = () => {
    touchTimer = setTimeout(() => {
      onShowOptions!(message);
      touchTimer = null;
    }, 1000);
  };
  const onTouchEnd = () => {
    clearTimeout(touchTimer);
  };

  const participantURL = toSpace({
    page: routes.library.participants,
    extension: [senderInfo!._id],
  });

  const date = parseISO(createdAt);

  return (
    <article
      ref={postRef}
      className={styles.post}
      style={
        isReply ? { padding: "0.6250rem 1.2500rem 0.6250rem 5.0000rem" } : {}
      }
      {...(onShowOptions ? { onTouchStart, onTouchEnd } : {})}
    >
      <button onClick={() => navigate("right", participantURL)}>
        {/* <Link href={participantURL}></Link> */}
        <IconButton
          size={36}
          variant="gray"
          icon={meetIcon(meetInfo?.meetupType as MeetupTypeEnum)}
          className="mr-5"
          style={{
            cursor: "default",
          }}
          iconSize={16}
        />
        {/* <Avatar
            size="2.5000rem"
            src={imagePaths.profile(tenant, senderInfo!._id, "avatar", true)}
            className="mr-5"
          /> */}
      </button>
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          {inheritance?.link && !isReply && !isComment && !profile && (
            <TippyTooltip content={inheritance.breadcrumb}>
              <Link href={inheritance?.link} className={styles.post__space}>
                {mediaId && (
                  <Icon icon={faFolders} size={16} className="mr-1" />
                )}
                {blogInfo && (
                  <Icon icon={faMessagePen} size={16} className="mr-1" />
                )}
                {inheritance?.source}
              </Link>
            </TippyTooltip>
          )}
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>
                {meetInfo?.meetupType === MeetupTypeEnum.Permalink
                  ? changePermalinkMeetName(meetInfo?.name || "")
                  : meetInfo?.name}
              </h4>
              <a></a>
              {createdAt ? (
                <TippyTooltip content={getDateAgo(date)}>
                  <span className="ml-2 mr-2">{format(date, "h:mm a")}</span>
                </TippyTooltip>
              ) : (
                ""
              )}

              {replySiblingParentId?.senderInfo?.displayName && (
                <span>(@{replySiblingParentId?.senderInfo?.displayName})</span>
              )}
            </div>
            {hasActions && (
              <div id="post" className={styles.post__action}>
                <IconButton
                  icon={isPinned ? faThumbTackSolid : faThumbTack}
                  size={25}
                  iconSize={15}
                  style={isPinned ? { visibility: "visible", opacity: 1 } : {}}
                  onClick={() => onPinMessage(message)}
                />
                <EmojiKeyboard id={_id!} onReact={onReact} />
                <IconButton
                  icon={faReply}
                  size={25}
                  iconSize={15}
                  onClick={onReply}
                />
                {senderInfo?._id === userId && (
                  <Menu
                    items={[
                      ...(senderInfo?._id === userId
                        ? [
                            {
                              title: "Edit",
                              icon: faEdit,
                              handler: () => onEdit(message),
                            },
                            {
                              title: "Delete",
                              icon: faTrash,
                              handler: () => onDelete(_id!, spaceInfo?.slug!),
                            },
                          ]
                        : []),
                    ]}
                  >
                    <IconButton icon={faEllipsis} size={25} iconSize={15} />
                  </Menu>
                )}
              </div>
            )}
          </header>
          <p
            className={styles.post__message}
            // dangerouslySetInnerHTML={{
            //   __html: output || "",
            // }}
          >
            {meetInfo?.description}
          </p>
          <div className={styles.post__participants}>
            {/* @ts-ignore */}
            <MeetUpStatus meetInfo={meetInfo} />

            <ParticipantsView
              /* @ts-ignore */
              participants={meetInfo?.participants || []}
            />
          </div>
          {(meetInfo?.meetStatus === MeetStatusEnum.Created ||
            meetInfo?.meetStatus === MeetStatusEnum.Started) && (
            <MeetupButton
              onClick={() =>
                handleJoinMeet(
                  meetInfo as BasicMeetup,
                  receiverInfo,
                  chatId as string,
                  roomInfo,
                )
              }
            />
          )}
        </div>
        <section className={styles.files}>
          {files &&
            files.length > 0 &&
            files.map((file) => (
              <Content key={file._id} content={file} onViewContent={onModal} />
            ))}
          {links &&
            links.length > 0 &&
            links.map((link) => (
              <Content key={link._id} content={link} onViewContent={onModal} />
            ))}
        </section>
        {emojis && emojis.length > 0 ? (
          <Emojis id={_id!} emojis={emojis} onReact={onReact} />
        ) : null}
      </div>
    </article>
  );
};

export default PostForMeet;

export const meetIcon = (meetupType: MeetupTypeEnum | AVMeetupType) => {
  let icon = faCirclePlay;
  switch (meetupType) {
    case MeetupTypeEnum.Meet || AVMeetupType.Meeting:
      icon = faCameraWeb;
      break;
    case MeetupTypeEnum.Meeting || AVMeetupType.ScheduledMeeting:
      icon = faCalendarClock;
      break;

    default:
      break;
  }

  return icon;
};

type MeetUpStatusProps = React.ComponentPropsWithoutRef<"span"> & {
  meetInfo: BasicMeetup;
  showUnderParticipants?: boolean;
};
export const MeetUpStatus = ({
  meetInfo,
  showUnderParticipants = false,
  ...rest
}: MeetUpStatusProps): React.ReactNode => {
  const [duration, setDuration] = React.useState(
    calculateTimeDuration(meetInfo.startedTime, ""),
  );

  React.useEffect(() => {
    if (
      meetInfo.meetStatus === MeetStatusEnum.Started &&
      meetInfo.startedTime
    ) {
      const intervalId = setInterval(() => {
        const duration = calculateTimeDuration(meetInfo?.startedTime || "", "");
        setDuration(duration);
      }, 60000); // Update every minute

      // Cleanup function to clear the interval on unmount
      return () => clearInterval(intervalId);
    }
  }, [meetInfo.startedTime, meetInfo.meetStatus]);

  if (!meetInfo) return "";

  let status = "";
  switch (meetInfo.meetStatus) {
    case MeetStatusEnum.Created:
      status = "Today, Now";
      break;
    case MeetStatusEnum.Started:
      status = `Today, Now ${duration ? `(${duration})` : ""}`;
      break;
    case MeetStatusEnum.Closed:
      status = calculateTimeDuration(
        meetInfo.createdAt,
        meetInfo.meetNowEndTime,
      );
      break;
    // case MeetStatusEnum.COMPLETED:
    //   status = "Completed";
    default:
      status = "Not Started";
      break;
  }

  return (
    <span className={styles.post__participants__status} {...rest}>
      {showUnderParticipants ? `(${status})` : status}
    </span>
  );
};

export const ParticipantsView = ({
  participants,
}: {
  participants: BasicMeetup["participants"] | undefined | null;
}) => {
  return (
    <TippyTooltip
      placement="top"
      content={
        <div className={styles.post__participantsTooltipContainer}>
          {participants?.map((participant: any) => (
            <div
              key={participant._id}
              className={
                styles.post__participantsTooltipContainer__singleParticipant
              }
            >
              <Avatar size={20} src={participant?.image || ""} />
              <span>{getUserName(participant)}</span>
            </div>
          ))}
        </div>
      }
    >
      <div>
        <ParticipantsStack participants={participants || []} />
      </div>
    </TippyTooltip>
  );
};

export const ParticipantsStack = ({
  participants,
}: {
  participants: BasicMeetup["participants"] | undefined | null;
}) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {participants?.slice(0, 4)?.map((participant: any) => {
          return (
            <Avatar
              key={participant._id}
              size="1.2500rem"
              src={participant.image}
              className={styles.post__participantsStack}
            />
          );
        })}
      </div>
      {participants?.length && participants?.length > 4 ? (
        <span className={styles.post__participantsLeftCount}>
          +{participants.length - 4}
        </span>
      ) : null}
      <span></span>
    </div>
  );
};
