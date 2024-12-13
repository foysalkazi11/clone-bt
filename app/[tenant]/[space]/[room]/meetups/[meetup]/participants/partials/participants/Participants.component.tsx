"use client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCommentLines,
  faEar,
  faEllipsisVertical,
  faMagnifyingGlass,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "../../page.module.scss";
import TippyTooltip from "library/tippy";
import createNumArray from "utils/arrar/createNumArray";
import { useMeetup } from "@av-meetup-react/contexts";
import { RemoteParticipant } from "livekit-client";
import ParticipantList from "@atomic/pages/participants/partials/ParticipantList.component";
import routes from "routes";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";

const numberArr = createNumArray(10);
export type ParticipantPanel = "participants" | "addParticipants";

type ParticipantsPageProps = {
  chatId: string;
  changePanel: (panel: ParticipantPanel) => void;
};

const Participants = ({ changePanel, chatId }: ParticipantsPageProps) => {
  //const chatId = searchParams?.["chatId"];
  const { state } = useMeetup();

  return (
    <React.Fragment>
      <Actionbar title="Participants">
        <IconButton
          onClick={() => changePanel("addParticipants")}
          className="mr-10"
          variant="outline"
          icon={faPlus}
        />
        <IconButton variant="outline" icon={faMagnifyingGlass} />
      </Actionbar>
      <div className={styles.participantContainer}>
        {chatId ? (
          <ParticipantList searchTerm={""} />
        ) : (
          state?.remoteParticipant?.map((participant, i) => (
            <Participant key={i} participant={participant} />
          ))
        )}
      </div>
    </React.Fragment>
  );
};

type ParticipantProps = {
  participant: RemoteParticipant;
};

const Participant = ({ participant }: ParticipantProps) => {
  const userInfo = participant?.metadata
    ? JSON.parse((participant?.metadata as string) || "")
    : {};
  const { room, meetup, space } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const router = useRouter();
  //console.log({ participant });
  const redirectStream = (userId: string, userName: string) => {
    if (!userId || !userName) return;

    const streamRoute = navigate.toSpace(
      {
        page: routes.library.meetups,
        extension: [meetup as string, "stream"],
        queryParams: { PMUserId: userId, PMUserName: userName },
      },
      isRoom,
    );
    router.push(streamRoute);
  };
  return (
    <div className={styles.singleParticipantContainer}>
      <div className={styles.singleParticipantContainer__leftSide}>
        <Avatar src={userInfo?.image} size={38} />
        <p className={styles.singleParticipantContainer__participantName}>
          {participant?.name || userInfo?.name}
        </p>
      </div>
      <div className={styles.singleParticipantContainer__rightSide}>
        <TippyTooltip content="Whisper">
          <IconButton icon={faEar} size={32} iconSize={18} />
        </TippyTooltip>
        <IconButton
          icon={faCommentLines}
          size={32}
          iconSize={18}
          onClick={() =>
            redirectStream(userInfo?.userId, userInfo?.displayName)
          }
        />
        <IconButton icon={faEllipsisVertical} size={32} iconSize={18} />
      </div>
    </div>
  );
};

export default Participants;
