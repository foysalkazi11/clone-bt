"use client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCircleCheck,
  faCircleXmark,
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
import { AVSessionRequests } from "@av-meetup-core/types/meetup-types";
import getUserName from "utils/string/userName";
import notification from "library/notification";
import { useUser } from "context/Auth.context";
import { useMeetupContext } from "context/Meetup.context";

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
      <div>
        {chatId ? (
          <ParticipantList searchTerm={""} />
        ) : (
          <>
            <WaitingRoomParticipants />
            <CurrentParticipant />
          </>
        )}
      </div>
    </React.Fragment>
  );
};

type WaitingRoomParticipantsProps = {
  waitingParticipants: AVSessionRequests[];
  sessionId: string;
  meetupId: string;
};
const WaitingRoomParticipants = () =>
  //   {
  //   waitingParticipants,
  //   meetupId,
  //   sessionId
  // }: WaitingRoomParticipantsProps
  {
    const { service } = useMeetup();
    const { currentMeetups } = useMeetupContext();
    const { currentMeetup } = currentMeetups;
    if (!currentMeetup) return null;
    const { id: meetupId, session } = currentMeetup;

    console.log({ waitingParticipant: session?.requests });

    const handleAcceptOrRejectGuestJoinRequest = async (
      uuid: string,
      guestEmail: string,
      acceptJoinRequest: boolean = true,
    ) => {
      if (!uuid || !session?._id)
        return notification("error", "No session found");
      if (!meetupId) return notification("error", "No Meetup found");
      if (!guestEmail) return notification("error", "Guest email not found");

      try {
        if (acceptJoinRequest) {
          await service?.acceptGuestJoinRequest({
            uuid,
            session: session?._id,
            meetup: meetupId,
            email: guestEmail,
          });
        } else {
          await service?.denyGuestJoinRequest({
            uuid,
            session: session?._id,
            meetup: meetupId,
            email: guestEmail,
          });
        }
      } catch (error) {
        notification(
          "error",
          `Failed to ${acceptJoinRequest ? "accept" : "reject"} guest join request`,
        );
      }
    };

    return (
      <div className={styles.participantContainer}>
        {session?.requests?.map((participant) => {
          const { image, uuid } = participant;
          return (
            <div
              key={participant.uuid}
              className={styles.singleParticipantContainer}
            >
              <div className={styles.singleParticipantContainer__leftSide}>
                <Avatar src={image || ""} size={38} />
                <p
                  className={styles.singleParticipantContainer__participantName}
                >
                  {getUserName(participant)}
                </p>
              </div>
              <div className={styles.singleParticipantContainer__rightSide}>
                <TippyTooltip content="Accept">
                  <IconButton
                    icon={faCircleCheck}
                    size={32}
                    iconSize={18}
                    iconColor="#28C397"
                    onClick={() =>
                      handleAcceptOrRejectGuestJoinRequest(
                        uuid || "",
                        //@ts-ignore
                        participant?.email || "",
                        true,
                      )
                    }
                  />
                </TippyTooltip>
                <TippyTooltip content="Reject">
                  <IconButton
                    icon={faCircleXmark}
                    size={32}
                    iconSize={18}
                    onClick={() =>
                      handleAcceptOrRejectGuestJoinRequest(
                        uuid || "",
                        //@ts-ignore
                        participant?.email || "",
                        false,
                      )
                    }
                  />
                </TippyTooltip>

                {/* <IconButton icon={faEllipsisVertical} size={32} iconSize={18} /> */}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

type ParticipantProps = {
  participant: RemoteParticipant;
};

const CurrentParticipant = () => {
  const { state } = useMeetup();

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
    <div className={styles.participantContainer}>
      {state?.remoteParticipant?.map((participant, index) => {
        const userInfo = participant?.metadata
          ? JSON.parse((participant?.metadata as string) || "")
          : {};

        return (
          <div key={index} className={styles.singleParticipantContainer}>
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
      })}
    </div>
  );
};

export default Participants;
