import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { useParams } from "next/navigation";
import React from "react";
import styles from "./PastMeetups.module.scss";
import { faCirclePlay } from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  MeetUpStatus,
  ParticipantsView,
} from "@atomic/molecules/Post/postForMeet/PostForMeet.component";
import useSpaceMessage from "hooks/api/useSpaceMessage";
import usePagination from "@atomic/organism/Threads/hooks/usePagination";
import { PostSkeleton } from "@atomic/organism/Threads/Space/SpaceThread.component";

const PastMeetups = () => {
  const { space } = useParams();
  const postsRef = React.useRef<HTMLDivElement>(null);
  // Id of the last message of previously fetched list
  const prevPosition = React.useRef("");

  // const { data, loading } = useQuery(GET_SPACE_MESSAGES, {
  //   variables: { getPastMeetUp: true, space: space as string },
  // });
  // console.log({ data });

  // if (loading) return <Spinner />;

  const { data, loading, fetchMore, subscribeToMore } = useSpaceMessage(
    { getPastMeetUp: true, space: space as string },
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
  );

  const { topRef, bottomRef } = usePagination(
    data,
    loading,
    fetchMore,
    prevPosition,
  );

  const meetups = data?.listMessagesForSpace?.items || [];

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
              <h3>{meetInfo?.name}</h3>
              <p>{meetInfo?.description}</p>
              <div className="d-flex ai-center gap-10">
                {" "}
                <Icon icon={faCirclePlay} color="primary" />
                {/* @ts-ignore */}
                <MeetUpStatus meetInfo={meetInfo} />
                {/* @ts-ignore */}
                <ParticipantsView participants={meetInfo?.participants} />
              </div>
              {/* <MeetupButton
              onClick={() =>
                // @ts-ignore
                handleRedirectMirrorPage(meetup?._id || "", meetup?.spaceId)
              }
            /> */}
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
