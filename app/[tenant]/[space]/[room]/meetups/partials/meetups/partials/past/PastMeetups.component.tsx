import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { useParams, usePathname } from "next/navigation";
import React from "react";
import styles from "./PastMeetups.module.scss";
import {
  faCalendarDay,
  faCalendarDays,
  faCameraWeb,
  faCirclePlay,
  faCommentLines,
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

const PastMeetups = () => {
  const { space, room } = useParams();
  const postsRef = React.useRef<HTMLDivElement>(null);
  // Id of the last message of previously fetched list
  const prevPosition = React.useRef("");
  const router = useRouter();
  const pathName = usePathname();
  const navigation = useNavigation();
  const isRoom = room !== "room";

  // const { data, loading } = useQuery(GET_SPACE_MESSAGES, {
  //   variables: { getPastMeetUp: true, space: space as string },
  // });
  // console.log({ data });

  // if (loading) return <Spinner />;

  const { data, loading, fetchMore, subscribeToMore } = useSpaceMessage(
    {
      meetFilter: {
        meetStatus: MeetStatusEnum.Closed,
        meetupType: MeetupTypeEnum.All,
      },
      space: space as string,
      room: isRoom ? (room as string) : "",
    },
    true,
    () => {
      /**
       * When we fetch message list by messagePointer, while fetching prevPage by prevToken then problem occurs
       * It keeps fetching until to the last position of the list
       * We want to restrict that, It should fetch one page at a time unless we reach the last position
       */
      if (prevPosition.current) {
        postsRef.current?.scrollIntoView({
          behavior: "instant",
          block: "end",
        });
      }
    },
    "cache-and-network",
  );

  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const meetups = data?.listMessagesForSpace?.items || [];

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

  const navigateToStream = (message: Message) => {
    const { meetInfo, senderInfo } = message;
    if (meetInfo?.meetupType === MeetupTypeEnum.MeetNow) {
      router.push(
        `${pathName}?${SearchParams.MESSAGE_POINTER}=${message?._id}`,
      );
    }
    if (meetInfo?.meetupType === MeetupTypeEnum.Meet) {
      router.push(
        navigation.toSpace({
          page: routes.library.participants,
          extension: [senderInfo?._id!, "message"],
          queryParams: {
            [SearchParams.MEMBER_NAME]: senderInfo?.displayName!,
            [SearchParams.MESSAGE_POINTER]: message?._id!,
          },
        }),
      );
    }
  };

  return (
    <>
      <div id="bottom" ref={bottomRef} />
      <div
        // style={{ display: "flex", flexDirection: "column-reverse" }}
        ref={postsRef}
      >
        {meetups?.map((meet) => {
          const { meetInfo } = meet;
          return (
            <div key={meet?._id} className={styles.meetup}>
              <div className="d-flex ai-center gap-10 pb-10">
                <Icon
                  icon={meetIcon(meetInfo?.meetupType as MeetupTypeEnum)}
                  color="primary"
                />
                <h3 className={styles.meetup__title}>{meetInfo?.name}</h3>{" "}
              </div>

              <p>{meetInfo?.description}</p>
              <div className="d-flex ai-center gap-10">
                {" "}
                {/* @ts-ignore */}
                <div className="d-flex ai-center gap-5">
                  <span className={styles.meetup__timeAndDate}>
                    {dateInfo(meetInfo?.createdAt).slice(0, 12)}
                  </span>{" "}
                  <span className={styles.meetup__time}>
                    {dateInfo(meetInfo?.createdAt).slice(12)}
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
              <StreamButton
                butText="Stream"
                icon={faCommentLines}
                className="mt-10"
                onClick={() => navigateToStream(meet)}
              />
            </div>
          );
        })}
      </div>
      <div id="top" ref={topRef} />
      {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />}
    </>
  );
};

export default PastMeetups;
