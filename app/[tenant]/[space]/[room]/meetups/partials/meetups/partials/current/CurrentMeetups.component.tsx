import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { useParams, usePathname } from "next/navigation";
import React from "react";
import styles from "./CurrentMeetups.module.scss";
import {
  faCalendarDay,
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

const CurrentMeetups = () => {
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
        meetStatus: MeetStatusEnum.NotClosed,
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
    // "cache-and-network",
  );

  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const meetups = data?.listMessagesForSpace?.items || [];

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
          return <SingleMeetup key={meet?._id} meetup={meet} />;
        })}
      </div>
      <div id="top" ref={topRef} />
      {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />}
    </>
  );
};

const meetIcon = (meetupType: MeetupTypeEnum) => {
  let icon = faCirclePlay;
  switch (meetupType) {
    case MeetupTypeEnum.Meet:
      icon = faCameraWeb;
      break;
    case MeetupTypeEnum.Meeting:
      icon = faCalendarDay;
      break;

    default:
      break;
  }

  return icon;
};

type SingleMeetupProps = {
  meetup: Message;
};

const SingleMeetup = ({ meetup }: SingleMeetupProps) => {
  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";
  const { meetInfo, spaceInfo } = meetup;

  const handleRedirectMirrorPage = React.useCallback(
    (mirrorId: string, spaceId: string) => {
      const mirrorRoute = toSpace(
        {
          space: spaceId || (space as string),
          page: "meetups",
          extension: ["mirror", mirrorId],
        },
        isRoom,
      );
      router.push(mirrorRoute);
    },
    [space, router, isRoom, toSpace],
  );

  return (
    <div className={styles.meetup}>
      <h3>{meetInfo?.name}</h3>
      <p>{meetInfo?.description || ""}</p>
      <span>
        {" "}
        <Icon
          icon={meetIcon(meetInfo?.meetupType as MeetupTypeEnum)}
          color="primary"
        />{" "}
        <MeetUpStatus meetInfo={meetInfo} />
      </span>
      <MeetupButton
        className="mt-10"
        onClick={() =>
          handleRedirectMirrorPage(
            meetInfo?.meetId || "",
            spaceInfo?.slug || "",
          )
        }
      />
    </div>
  );
};

export default CurrentMeetups;
