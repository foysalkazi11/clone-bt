import { useQuery } from "@apollo/client";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import { useParams } from "next/navigation";
import React from "react";
import styles from "./PastMeetups.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { BasicMeetup } from "@type/graphql";
import { faCirclePlay } from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  MeetUpStatus,
  ParticipantsStack,
  ParticipantsView,
} from "@atomic/molecules/Post/postForMeet/PostForMeet.component";

const PastMeetups = () => {
  const { space } = useParams();
  const { data, loading } = useQuery(GET_SPACE_MESSAGES, {
    variables: { getPastMeetUp: true, space: space as string },
  });
  console.log({ data });

  if (loading) return <Spinner />;

  const meetups = data?.listMessagesForSpace?.items || [];

  return (
    <>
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
    </>
  );
};

export default PastMeetups;
