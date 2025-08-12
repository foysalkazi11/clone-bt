import { useParams, usePathname } from "next/navigation";
import React, { useState, useRef, useCallback, useEffect } from "react";
import styles from "./PastMeetups.module.scss";
import {
  faCalendarCircleMinus,
  faCalendarClock,
  faCalendarDays,
  faCameraWeb,
  faCirclePlay,
  faEllipsisV,
  faEye,
} from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  MeetUpStatus,
  ParticipantsView,
} from "@atomic/molecules/Post/postForMeet/PostForMeet.component";
import { BasicMeetup, MeetStatusEnum, MeetupTypeEnum } from "@type/graphql";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { useToRemoveMeetupAndStream } from "hooks/api/meetup/useToCreateNewMeetup";
import getLocaleDateString from "utils/date/getLocaleDateString";
import { useQuery } from "@apollo/client";
import { GET_MEETUP_LIST } from "@graphql/meetup.graphql";
import { MeetupPanel } from "../../../../page";
import notification from "library/notification";
import { useMeetupContext } from "context/Meetup.context";
import { AVMeetup, PastMeetup } from "@av-meetup-core/types";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupService } from "@av-meetup-react/contexts";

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
  // const { pastMeetups } = useMeetupContext();
  const meetupService = useMeetupService();
  const [pastMeetupsByQuery, setPastMeetupsByQuery] = useState<PastMeetup[]>(
    [],
  );
  const [pastPage, setPastPage] = useState(1);
  const [loadingPast, setLoadingPast] = useState(false);
  const [hasMorePast, setHasMorePast] = useState(true);
  const limit = 20;

  // const { data, loading } = useQuery(GET_MEETUP_LIST, {
  //   variables: {
  //     input: {
  //       meetFilter: {
  //         meetStatus: MeetStatusEnum.Closed,
  //         meetupType: MeetupTypeEnum.All,
  //       },
  //       space: space as string,
  //       room: isRoom ? (room as string) : "",
  //     },
  //   },
  //   fetchPolicy: "cache-and-network",
  // });
  // const { data, loading } = useQuery(GET_MEETUP_LIST, {
  //   variables: {
  //     input: {
  //       meetFilter: {
  //         meetStatus: MeetStatusEnum.Closed,
  //         meetupType: MeetupTypeEnum.All,
  //       },
  //       space: space as string,
  //       room: isRoom ? (room as string) : "",
  //     },
  //   },
  //   fetchPolicy: "cache-and-network",
  // });

  // const meetups = pastMeetups.meetups;
  const meetIcon = (meetupType: AVMeetupType) => {
    let icon = faCirclePlay;
    switch (meetupType) {
      case AVMeetupType.Meeting:
        icon = faCameraWeb;
        break;
      case AVMeetupType.ScheduledMeeting:
        icon = faCalendarDays;
        break;

      default:
        break;
    }

    return icon;
  };

  useEffect(() => {
    if (!meetupService) return;

    const fetchPastMeetups = async () => {
      try {
        setLoadingPast(true);
        const response = await meetupService.getPastMeetups(
          space as string,
          pastPage,
          limit,
        );

        const newMeetups = response?.data || [];

        setPastMeetupsByQuery((prev) => [...prev, ...newMeetups]);

        // If returned items < limit, then no more pages
        if (newMeetups.length < limit) {
          setHasMorePast(false);
        }
      } catch (error) {
        console.error("Failed to fetch past meetups:", error);
      } finally {
        setLoadingPast(false);
      }
    };

    fetchPastMeetups();
  }, [space, meetupService, pastPage]);

  // Intersection Observer to trigger next page load
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastMeetupRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (loadingPast) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMorePast) {
          setPastPage((prev) => prev + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [loadingPast, hasMorePast],
  );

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
        handler: () => changePanel("scheduleMeetup", meetInfo?.meetId!),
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
        {pastMeetupsByQuery?.map((meetInfo, index) => {
          const isLast = index === pastMeetupsByQuery.length - 1;
          return (
            <div
              key={meetInfo?.id}
              className={styles.meetup}
              ref={isLast ? lastMeetupRef : null}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 pb-2">
                  <Icon icon={meetIcon(meetInfo?.type)} color="primary" />
                  <h3
                    // onClick={() => navigateToStream(meetInfo as BasicMeetup)}
                    className={styles.meetup__title}
                  >
                    {meetInfo?.title}
                  </h3>{" "}
                </div>
                {/* {renderMenu(meetInfo as BasicMeetup)} */}
              </div>

              <p>{meetInfo?.description}</p>
              <div className="flex items-center gap-2">
                {" "}
                {/* @ts-ignore */}
                <div className="flex items-center gap-1">
                  <span className={styles.meetup__timeAndDate}>
                    {getLocaleDateString(
                      new Date(
                        meetInfo?.startTime || "2025-01-03T06:59:20.335Z",
                      ),
                    ).slice(0, 12)}
                  </span>{" "}
                  <span className={styles.meetup__time}>
                    {getLocaleDateString(
                      new Date(
                        meetInfo?.startTime || "2025-01-03T06:59:20.335Z",
                      ),
                    ).slice(12)}
                  </span>
                </div>
                {/* <MeetUpStatus
                  style={{ color: "var(--foreground-light)" }}
                  meetInfo={meetInfo as AVMeetup}
                  showUnderParticipants
                /> */}
                {/* @ts-ignore */}
                <ParticipantsView participants={meetInfo?.participants} />
              </div>
              {/* <StreamButton
                butText="Stream"
                icon={faCommentLines}
                className="mt-2"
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
