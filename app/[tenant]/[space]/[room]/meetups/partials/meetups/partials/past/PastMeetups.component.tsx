import { useParams, usePathname } from "next/navigation";
import React, { useMemo } from "react";
import styles from "./PastMeetups.module.scss";
import {
  faCalendarCircleMinus,
  faCalendarClock,
  faCalendarDay,
  faCalendarDays,
  faCameraWeb,
  faCirclePlay,
  faCommentLines,
  faEllipsisV,
  faEye,
} from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  MeetUpStatus,
  ParticipantsView,
} from "@atomic/molecules/Post/postForMeet/PostForMeet.component";
import useSpaceMessage from "hooks/api/useSpaceMessage";
import usePagination from "@atomic/organism/Threads/hooks/usePagination";
import { PostSkeleton } from "@atomic/organism/Threads/Space/SpaceThread.component";
import { dateInfo } from "utils/date/getDateDistance";
import { MeetStatusEnum, MeetupTypeEnum } from "@type/graphql";
import {
  MeetupButton,
  StreamButton,
} from "@atomic/organism/mirror/MirrorSettings.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { useToRemoveMeetupAndStream } from "hooks/api/meetup/useToCreateNewMeetup";
import getLocaleDateString from "utils/date/getLocaleDateString";
import { useQuery } from "@apollo/client";
import { GET_MEETUP_LIST } from "@graphql/meetup.graphql";
import { MeetupPanel } from "../../../../page";
import notification from "library/notification";
import { useMeetupContext } from "context/Meetup.context";

type TPastMeetups = {
  changePanel?: (panel: MeetupPanel, meetupId?: string) => void;
};
const PastMeetups = ({ changePanel = () => {} }: TPastMeetups) => {
  const { space, room } = useParams();
  const postsRef = React.useRef<HTMLDivElement>(null);
  // Id of the last message of previously fetched list
  const prevPosition = React.useRef("");
  const router = useRouter();
  const pathName = usePathname();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const handleRemoveMeetup = useToRemoveMeetupAndStream();
  const { updateUserMeetupStatus } = useMeetupContext();
  //const { pastMeetups } = useMeetupContext();
  ///console.log(pastMeetups.meetups);

  const { data, loading } = useQuery(GET_MEETUP_LIST, {
    variables: {
      input: {
        meetFilter: {
          meetStatus: MeetStatusEnum.Closed,
          meetupType: MeetupTypeEnum.All,
        },
        space: space as string,
        room: isRoom ? (room as string) : "",
      },
    },
    fetchPolicy: "cache-and-network",
  });

  //console.log(data);

  // const { data, loading, fetchMore, subscribeToMore } = useSpaceMessage(
  //   {
  //     meetFilter: {
  //       meetStatus: MeetStatusEnum.Closed,
  //       meetupType: MeetupTypeEnum.All,
  //     },
  //     space: space as string,
  //     room: isRoom ? (room as string) : "",
  //   },
  //   true,
  //   () => {
  //     /**
  //      * When we fetch message list by messagePointer, while fetching prevPage by prevToken then problem occurs
  //      * It keeps fetching until to the last position of the list
  //      * We want to restrict that, It should fetch one page at a time unless we reach the last position
  //      */
  //     if (prevPosition.current) {
  //       postsRef.current?.scrollIntoView({
  //         behavior: "instant",
  //         block: "end",
  //       });
  //     }
  //   },
  //   "cache-and-network",
  // );

  // const { topRef, bottomRef } = usePagination(
  //   data,
  //   loading,
  //   fetchMore,
  //   prevPosition,
  // );

  const meetups = data?.getMeetUpList || [];

  const meetIcon = (meetupType: MeetupTypeEnum) => {
    let icon = faCirclePlay;
    switch (meetupType) {
      case MeetupTypeEnum.Meet:
        icon = faCameraWeb;
        break;
      case MeetupTypeEnum.Meeting:
        icon = faCalendarDays;
        break;

      default:
        break;
    }

    return icon;
  };

  const navigateToStream = (meetInfo: BasicMeetup) => {
    // const { meetInfo, senderInfo } = message;
    if (!meetInfo.meetId) return notification("error", "No meetup found !!!");
    if (meetInfo?.meetupType === MeetupTypeEnum.MeetNow) {
      router.push(
        //`${pathName}?${SearchParams.MESSAGE_POINTER}=${message?._id}`,
        `${pathName}?${SearchParams.MESSAGE_POINTER}=${meetInfo?.messageId}`,
      );
    }
    if (meetInfo?.meetupType === MeetupTypeEnum.Meeting) {
      updateUserMeetupStatus({ isPreviewed: true, isJoined: true });
      router.push(
        navigate.toSpace(
          {
            page: routes.library.meetups,
            extension: [meetInfo.meetId, "participants"],
            queryParams: {
              ["viewStatus"]: "past",
            },
          },
          isRoom,
          true,
        ),
      );
    }

    // if (meetInfo?.meetupType === MeetupTypeEnum.Meet) {
    //   router.push(
    //     navigation.toSpace({
    //       page: routes.library.participants,
    //       extension: [senderInfo?._id!, "message"],
    //       queryParams: {
    //         [SearchParams.MEMBER_NAME]: senderInfo?.displayName!,
    //         [SearchParams.MESSAGE_POINTER]: message?._id!,
    //       },
    //     }),
    //   );
    // }
  };

  const renderMenu = (meetInfo: BasicMeetup) => {
    // const { meetInfo, senderInfo } = message;

    let menuArray: TMenu[] = [];
    menuArray = [
      {
        title: "View",
        icon: faEye,
        handler: () => navigateToStream(meetInfo),
      },
      // {
      //   title: "Reschedule",
      //   icon: faCalendarClock,
      // },
      {
        title: "Delete",
        icon: faCalendarCircleMinus,
        handler: () => {
          // handleRemoveMeetup(meetInfo?.meetId || "", message?._id || "");
          handleRemoveMeetup(meetInfo?.meetId || "");
        },
      },
    ];
    if (meetInfo?.meetupType === MeetupTypeEnum.Meeting) {
      menuArray.push({
        title: "Reschedule",
        icon: faCalendarClock,
        handler: () => changePanel("scheduleMeetup", meetInfo?.meetId),
      });
    }

    return (
      <Menu items={menuArray} placement="bottom-start">
        <IconButton size={32} icon={faEllipsisV} />
      </Menu>
    );
  };

  return (
    <>
      <div
        id="bottom"
        // ref={bottomRef}
      />
      <div
        // style={{ display: "flex", flexDirection: "column-reverse" }}
        ref={postsRef}
      >
        {meetups?.map((meetInfo) => {
          return (
            <div key={meetInfo?._id} className={styles.meetup}>
              <div className="d-flex ai-center jc-between">
                <div className="d-flex ai-center gap-5 pb-10">
                  <Icon
                    icon={meetIcon(meetInfo?.meetupType as MeetupTypeEnum)}
                    color="primary"
                  />
                  <h3
                    onClick={() => navigateToStream(meetInfo)}
                    className={styles.meetup__title}
                  >
                    {meetInfo?.name}
                  </h3>{" "}
                </div>
                {renderMenu(meetInfo)}
              </div>

              <p>{meetInfo?.description}</p>
              <div className="d-flex ai-center gap-10">
                {" "}
                {/* @ts-ignore */}
                <div className="d-flex ai-center gap-5">
                  <span className={styles.meetup__timeAndDate}>
                    {getLocaleDateString(new Date(meetInfo?.createdAt)).slice(
                      0,
                      12,
                    )}
                  </span>{" "}
                  <span className={styles.meetup__time}>
                    {getLocaleDateString(new Date(meetInfo?.createdAt)).slice(
                      12,
                    )}
                  </span>
                </div>
                <MeetUpStatus
                  style={{ color: "var(--foreground-light)" }}
                  meetInfo={meetInfo}
                  showUnderParticipants
                />
                {/* @ts-ignore */}
                <ParticipantsView participants={meetInfo?.participants} />
              </div>
              {/* <StreamButton
                butText="Stream"
                icon={faCommentLines}
                className="mt-10"
                onClick={() => navigateToStream(meet)}
              /> */}
            </div>
          );
        })}
      </div>
      <div
        id="top"
        // ref={topRef}
      />
      {/* {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />} */}
    </>
  );
};

export default PastMeetups;
