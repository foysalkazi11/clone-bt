"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import Mention from "./partials/Mention.component";
import React, { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { useSpace } from "context/Space.context";
import { GET_SAVED_MESSAGES } from "@graphql/saved.graphql";
import createNumArray from "utils/arrar/createNumArray";
import { useRoom } from "context/Room.context";
import { useSearchParams } from "next/navigation";
import { AVMeetupType } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
const numberArray = createNumArray(5);

type SavedPageProps = Params & {
  profile: string;
};
const SavedPage = (props: SavedPageProps) => {
  const { profile } = props;
  const queryParams = useSearchParams();
  const chatId = queryParams.get("chatId");
  const { id: space } = useSpace();
  const { slug: room } = useRoom();
  const { meetupId, currentMeetups, isMeetup } = useMeetupContext();
  const { currentMeetup } = currentMeetups;

  const meetId = useMemo(
    () =>
      isMeetup && currentMeetup?.type === AVMeetupType.ScheduledMeeting
        ? meetupId
        : "",
    [currentMeetup?.type, isMeetup, meetupId],
  );

  const { data, loading } = useQuery(GET_SAVED_MESSAGES, {
    variables: {
      input: {
        limit: 10,
        space,
        room,
        chatId: profile || chatId,
        meetId,
      },
    },
  });
  return (
    <SpaceWrapper>
      <div>
        <Actionbar title="Saved Messages">
          <IconButton variant="outline" icon={faSearch} />
        </Actionbar>
        {loading ? (
          <SavedPageSkeleton />
        ) : (
          data?.listPinMessages.items.map((mention, i) => (
            <Mention key={i} {...mention} />
          ))
        )}
      </div>
    </SpaceWrapper>
  );
};

const SavedPageSkeleton = () =>
  numberArray.map((num) => <Mention.Skeleton key={num} />);

export default SavedPage;
