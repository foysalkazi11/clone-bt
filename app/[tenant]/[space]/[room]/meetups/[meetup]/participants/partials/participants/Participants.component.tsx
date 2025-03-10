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
  faGear,
  faMagnifyingGlass,
  faMapPin,
  faMicrophoneSlash,
  faPlus,
  faUserXmark,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCircleCheck as faCircleCheckBold,
  faCircleXmark as faCircleXmarkBold,
  faUserSlash,
} from "@fortawesome/pro-solid-svg-icons";
import React, { useContext, useEffect, useRef } from "react";

import styles from "../../page.module.scss";
import TippyTooltip from "library/tippy";
import createNumArray from "utils/arrar/createNumArray";
import { useMeetup, useMeetupParticipant } from "@av-meetup-react/contexts";
import { LocalParticipant, RemoteParticipant } from "livekit-client";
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
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { GuestRequestActionTypes } from "@av-meetup-core/types/guest-request-action.types";
import {
  AVMeetupParticipantRoleType,
  MeetupGuestRequestActionEnum,
} from "@av-meetup-core/enums";
import { useAcceptOrDenyJoinRequest } from "hooks/api/meetup/useAcceptOrDenyJoinRequest";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useMuteControl, useWhisperControl } from "@av-meetup-react/hooks";

import withMeetupParticipantProvider from "@atomic/hoc/meetup/withMeetupParticipantProvider";

//import { useWhisperControl } from "hooks/useWhisperControl";

const numberArr = createNumArray(10);
export type ParticipantPanel = "participants" | "addParticipants";

type ParticipantsPageProps = {
  chatId: string;
  changePanel: (panel: ParticipantPanel) => void;
};

const Participants = ({ changePanel, chatId }: ParticipantsPageProps) => {
  const { service, state } = useMeetup();
  const { currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const participants = (currentMeetup?.session?.participants ||
    []) as unknown as RemoteParticipant[];
  const { muteAll, unmuteAll, muteAllExceptSpeaker } = useMuteControl(
    state.remoteParticipant,
  );

  const { state: participantState } = useMeetupParticipant();
  // console.log({
  //   participantState,
  //   mute: participantState?.userInfo?.role === AVMeetupParticipantRoleType.Host,
  //   remoteParticipant: state.remoteParticipant,
  //   LocalParticipant: state.localParticipant,
  // });

  const isUserPermitted = React.useMemo(
    () => participantState?.userInfo?.role === AVMeetupParticipantRoleType.Host,
    [participantState?.userInfo?.role],
  );

  const handleGuestRequestAction = React.useCallback(
    async (data: GuestRequestActionTypes) => {
      if (!service) return;
      try {
        await service?.guestRequestAction(data);
        notification("success", `Requested ${data.action} successfully`);
      } catch (error) {
        notification("error", `Failed to request ${data.action}`);
      }
    },
    [service],
  );

  const menus: TMenu[] = React.useMemo(() => {
    const menu: TMenu[] = [
      {
        title: "Settings",
        icon: faGear,
      },

      // {
      //   title: "Unmute All",
      //   icon: faCommentLines,
      //   handler: unmuteAll,
      // },
    ];
    if (isUserPermitted) {
      menu.push({
        title: "Mute All",
        icon: faMicrophoneSlash,
        handler: muteAllExceptSpeaker,
      });
    }

    if (currentMeetup?.session?.requests?.length && isUserPermitted) {
      menu.push(
        {
          title: "Accept All",
          icon: faCircleCheck,
          handler: () =>
            handleGuestRequestAction({
              action: MeetupGuestRequestActionEnum.AcceptAll,
              meetup: currentMeetup.id || "",
              session: currentMeetup.session?._id || "",
            }),
        },
        {
          title: "Deny All",
          icon: faCircleXmark,
          handler: () =>
            handleGuestRequestAction({
              action: MeetupGuestRequestActionEnum.DenyAll,
              meetup: currentMeetup.id || "",
              session: currentMeetup.session?._id || "",
            }),
        },
      );
    }

    return menu;
  }, [
    currentMeetup?.id,
    currentMeetup?.session?._id,
    currentMeetup?.session?.requests?.length,
    handleGuestRequestAction,
    muteAllExceptSpeaker,
    isUserPermitted,
  ]);

  return (
    <React.Fragment>
      <Actionbar title="Participants">
        <IconButton
          onClick={() => changePanel("addParticipants")}
          className="mr-2"
          variant="outline"
          icon={faPlus}
        />

        <IconButton
          variant="outline"
          className="mr-2"
          icon={faMagnifyingGlass}
        />
        <Menu items={menus}>
          <IconButton
            variant="outline"
            className="mr-2"
            icon={faEllipsisVertical}
          />
        </Menu>
      </Actionbar>
      <div className={styles.wrapper}>
        <WaitingRoomParticipants />
        {chatId ? <ParticipantList searchTerm={""} /> : <CurrentParticipant />}
      </div>
    </React.Fragment>
  );
};

type WaitingRoomParticipantsProps = {
  waitingParticipants: AVSessionRequests[];
  sessionId: string;
  meetupId: string;
};
const WaitingRoomParticipants = () => {
  const { currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const { handleAcceptOrRejectGuestJoinRequest, acceptLoading, rejectLoading } =
    useAcceptOrDenyJoinRequest();
  const { state } = useMeetup();
  const userInfo = JSON.parse(state?.localParticipant?.metadata || "");
  if (!currentMeetup) return null;
  const { id: meetupId, session } = currentMeetup;
  // console.log({ waitingParticipant: session?.requests });
  if (!session?.requests?.length) return null;
  if (userInfo?.role !== AVMeetupParticipantRoleType.Host) return null;

  // const handleAcceptOrRejectGuestJoinRequest = async (
  //   uuid: string,
  //   guestEmail: string,
  //   acceptJoinRequest: boolean = true,
  // ) => {
  //   if (!uuid || !session?._id)
  //     return notification("error", "No session found");
  //   if (!meetupId) return notification("error", "No Meetup found");
  //   if (!guestEmail) return notification("error", "Guest email not found");
  //   console.log({ uuid, guestEmail, acceptJoinRequest });

  //   try {
  //     if (acceptJoinRequest) {
  //       await service?.acceptGuestJoinRequest({
  //         uuid,
  //         session: session?._id,
  //         meetup: meetupId,
  //         email: guestEmail,
  //       });
  //     } else {
  //       await service?.denyGuestJoinRequest({
  //         uuid,
  //         session: session?._id,
  //         meetup: meetupId,
  //         email: guestEmail,
  //       });
  //     }
  //   } catch (error) {
  //     notification(
  //       "error",
  //       `Failed to ${acceptJoinRequest ? "accept" : "reject"} guest join request`,
  //     );
  //   }
  // };

  return (
    <div className={styles.participantContainer}>
      <div className={styles.singleParticipantContainer}>
        <div className={styles.singleParticipantContainer__leftSide}>
          <h4 className={styles.singleParticipantContainer__leftSide__header}>
            Waiting Room
          </h4>
        </div>
        <div className={styles.singleParticipantContainer__rightSide}>
          <TippyTooltip content="Accept">
            <Icon
              icon={faCircleCheckBold}
              size={18}
              color="var(--color-accepted)"
            />
          </TippyTooltip>
          <TippyTooltip content="Reject">
            <Icon
              icon={faCircleXmarkBold}
              size={18}
              color="var(--color-rejected)"
              className="mr-5"
            />
          </TippyTooltip>

          {/* <IconButton icon={faEllipsisVertical} size={32} iconSize={18} /> */}
        </div>
      </div>

      {session?.requests?.map((participant) => {
        const { image, uuid } = participant;
        return (
          <div
            key={participant.uuid}
            className={styles.singleParticipantContainer}
          >
            <div className={styles.singleParticipantContainer__leftSide}>
              <Avatar src={image || ""} size={38} />
              <p className={styles.singleParticipantContainer__participantName}>
                {`${getUserName(participant)}(Guest)`}
              </p>
            </div>
            <div className={styles.singleParticipantContainer__rightSide}>
              <TippyTooltip content="Accept">
                {acceptLoading ? (
                  <Spinner size={18} variant="primary" />
                ) : (
                  <Icon
                    icon={faCircleCheck}
                    size={18}
                    color="var(--color-accepted)"
                    className="pointer"
                    onClick={() =>
                      handleAcceptOrRejectGuestJoinRequest(
                        uuid || "",
                        participant?.email || "",
                        session?._id || "",
                        meetupId || "",
                        true,
                      )
                    }
                  />
                )}
              </TippyTooltip>
              <TippyTooltip content="Reject">
                {rejectLoading ? (
                  <Spinner size={18} variant="primary" />
                ) : (
                  <Icon
                    icon={faCircleXmark}
                    size={18}
                    color="var(--color-rejected)"
                    className="pointer mr-5"
                    onClick={() =>
                      handleAcceptOrRejectGuestJoinRequest(
                        uuid || "",
                        participant?.email || "",
                        session?._id || "",
                        meetupId || "",
                        false,
                      )
                    }
                  />
                )}
              </TippyTooltip>

              {/* <IconButton icon={faEllipsisVertical} size={32} iconSize={18} /> */}
            </div>
          </div>
        );
      })}
      <div className={styles.participantContainer__borderBottom}></div>
    </div>
  );
};

type ParticipantProps = {
  participant: RemoteParticipant;
};

const CurrentParticipant = withMeetupParticipantProvider(() => {
  const { state } = useMeetup();
  const participants = state?.remoteParticipant || [];
  const { state: participantState } = useMeetupParticipant();
  const { unmute, mute } = useMuteControl(participants);
  // console.log({
  //   remoteParticipants: participants,
  //   localParticipant: state.localParticipant,
  //   participants: participantState,
  // });

  const isUserPermitted =
    participantState?.userInfo?.role === AVMeetupParticipantRoleType.Host;

  const {
    startWhisper,
    createOffer,
    acceptOffer,
    submitAnswer,
    addIceCandidate,
    endWhisper,
    localStream,
    remoteStream,
    isWhisperActive,
  } = useWhisperControl();
  const toggleWhisper = () => {
    if (isWhisperActive) {
      endWhisper();
    } else {
      startWhisper();
      createOffer();
    }
  };

  const localAudioRef = useRef<HTMLAudioElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (localAudioRef.current && localStream) {
      (localAudioRef.current as HTMLAudioElement).srcObject = localStream;
    }
  }, [localStream]);

  useEffect(() => {
    if (remoteAudioRef.current && remoteStream) {
      (remoteAudioRef.current as HTMLAudioElement).srcObject = remoteStream;
    }
  }, [remoteStream]);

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
                {participant?.name || userInfo?.displayName}
              </p>
            </div>
            <div className={styles.singleParticipantContainer__rightSide}>
              {/* <TippyTooltip content="Mute">
                <IconButton
                  icon={faMicrophoneSlash}
                  size={32}
                  iconSize={18}
                  onClick={() => mute(participant.sid)}
                />
              </TippyTooltip>
              <TippyTooltip content="Unmute">
                <IconButton
                  icon={faCommentLines}
                  size={32}
                  iconSize={18}
                  onClick={() => unmute(participant.sid)}
                />
              </TippyTooltip> */}
              <TippyTooltip content="Whisper">
                <IconButton
                  icon={faEar}
                  size={32}
                  iconSize={18}
                  onClick={toggleWhisper}
                />
              </TippyTooltip>
              <TippyTooltip content="Private Message">
                <IconButton
                  icon={faCommentLines}
                  size={32}
                  iconSize={18}
                  onClick={() =>
                    redirectStream(
                      participant?.name || userInfo?.displayName,
                      userInfo?.userId,
                    )
                  }
                />
              </TippyTooltip>

              <Menu
                items={
                  isUserPermitted
                    ? [
                        {
                          title: "Pin Speaker",
                          icon: faMapPin,
                        },
                        {
                          title: "Mute",
                          icon: faMicrophoneSlash,
                          handler: () => mute(participant.sid),
                        },
                        {
                          title: "Remove",
                          icon: faUserXmark,
                        },
                      ]
                    : []
                }
              >
                <IconButton icon={faEllipsisVertical} size={32} iconSize={18} />
              </Menu>
            </div>
            <audio ref={localAudioRef} autoPlay muted />
            <audio ref={remoteAudioRef} autoPlay />
          </div>
        );
      })}
    </div>
  );
});

export default withMeetupParticipantProvider(Participants);

export const sessionRequests: AVSessionRequests[] = [
  {
    uuid: "req-123-456",
    clientId: "client-001",
    email: "john.doe@example.com",
    firstName: "John",
    lastName: "Doe",
    image: "https://example.com/avatars/john.jpg",
    displayName: "John D.",
    createdAt: "2024-03-20T10:00:00Z",
    updatedAt: "2024-03-20T10:00:00Z",
  },
  {
    uuid: "req-789-012",
    clientId: "client-002",
    email: "jane.smith@example.com",
    firstName: "Jane",
    lastName: "Smith",
    image: "https://example.com/avatars/john.jpg",
    displayName: "Jane S.",
    createdAt: "2024-03-20T11:30:00Z",
    updatedAt: "2024-03-20T11:30:00Z",
  },
];
