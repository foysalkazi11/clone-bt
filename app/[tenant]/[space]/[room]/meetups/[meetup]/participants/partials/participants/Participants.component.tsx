"use client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCircleCheck,
  faCircleUser,
  faCircleXmark,
  faCommentExclamation,
  faCommentLines,
  faEar,
  faEllipsisVertical,
  faGear,
  faMagnifyingGlass,
  faMapPin,
  faMicrophoneSlash,
  faPlus,
  faThumbTack,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCircleCheck as faCircleCheckBold,
  faCircleXmark as faCircleXmarkBold,
  faThumbTack as faThumbTackSolid,
} from "@fortawesome/pro-solid-svg-icons";
import React, { useEffect, useRef } from "react";

import styles from "../../page.module.scss";
import TippyTooltip from "library/tippy";
import createNumArray from "utils/arrar/createNumArray";
import {
  MeetupParticipantProvider,
  useMeetup,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import { RemoteParticipant } from "livekit-client";
import ParticipantList from "@atomic/pages/participants/partials/ParticipantList.component";
import routes from "routes";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import { AVSessionRequests } from "@av-meetup-core/types/meetup-types";
import getUserName from "utils/string/userName";
import notification from "library/notification";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import { GuestRequestActionTypes } from "@av-meetup-core/types/guest-request-action.types";
import { AVMeetupParticipantRoleType } from "@av-meetup-core/enums";
import { useAcceptOrDenyJoinRequest } from "hooks/api/meetup/useAcceptOrDenyJoinRequest";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useMuteControl } from "@av-meetup-react/hooks";
import { useWhisperDataChannel } from "@av-meetup-react/hooks/useWhisperCalling";
import {
  JoinRequestActionVariables,
  MeetupGuestRequestActionEnum,
} from "@av-meetup-core/schemas/mutations/join-request-action.graphql";
import { useUser } from "context/Auth.context";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { RoleAccessEnum } from "@type/graphql";

const numberArr = createNumArray(10);
export type ParticipantPanel = "participants" | "addParticipants";

type ParticipantsPageProps = {
  chatId: string;
  changePanel: (panel: ParticipantPanel) => void;
};

const Participants = ({ changePanel, chatId }: ParticipantsPageProps) => {
  const { service } = useMeetup();
  const { currentMeetups } = useMeetupContext();
  const { currentMeetup } = currentMeetups;
  const participants = (currentMeetup?.session?.participants ||
    []) as unknown as RemoteParticipant[];
  const { muteAll, unmuteAll } = useMuteControl(participants);

  const handleGuestRequestAction = React.useCallback(
    async (data: GuestRequestActionTypes) => {
      if (!service) return;
      try {
        await service?.guestRequestAction(data);
        notification("success", `Requested successfully`);
      } catch (error) {
        notification("error", `Failed to request`);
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
      {
        title: "Mute All",
        icon: faMicrophoneSlash,
        handler: muteAll,
      },
      // {
      //   title: "Unmute All",
      //   icon: faCommentLines,
      //   handler: unmuteAll,
      // },
    ];

    if (currentMeetup?.session?.requests?.length) {
      menu.push(
        {
          title: "Accept All",
          icon: faCircleCheck,
          handler: () =>
            handleGuestRequestAction({
              meetup: currentMeetup.id || "",
              session: currentMeetup?.session?._id || "",
              action: MeetupGuestRequestActionEnum.AcceptAll,
            }),
        },
        {
          title: "Deny All",
          icon: faCircleXmark,
          handler: () =>
            handleGuestRequestAction({
              meetup: currentMeetup.id || "",
              session: currentMeetup?.session?._id || "",
              action: MeetupGuestRequestActionEnum.DenyAll,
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
    muteAll,
    // unmuteAll,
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
  const { id: meetupId, spaceId, session } = currentMeetup;
  console.log({ waitingParticipant: session?.requests });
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
                {getUserName(participant)}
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
                        meetupId || "",
                        spaceId || "",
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
                        meetupId || "",
                        spaceId || "",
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

const CurrentParticipant = () => {
  const { state, service } = useMeetup();

  return (
    <section className={styles.participantContainer}>
      {state?.remoteParticipant?.map((participant, index) => {
        return (
          <MeetupParticipantProvider key={index} participant={participant}>
            <SingleParticipant participant={participant} />
          </MeetupParticipantProvider>
        );
      })}
    </section>
  );
};

const SingleParticipant = ({
  participant,
}: {
  participant: RemoteParticipant;
}) => {
  const { state, actions } = useMeetup();
  const { initiate } = useWhisperDataChannel({});
  const { state: participantState } = useMeetupParticipant();
  const participants = state?.remoteParticipant || [];
  const { mute, unmute } = useMuteControl(participants);
  const {
    actions: { pinParticipant, unpinParticipant },
  } = useMeetupParticipant();
  const { meetupWhisperMeet } = useMeetupContext();
  const user = useUser();

  // on create whisper call
  const onCreateWhisperCall = async (member: Member) => {
    try {
      meetupWhisperMeet.setWhisperMeetState((pre) => ({
        ...pre,
        show: true,
        userSide: "Caller",
        callerData: {
          userId: user?.id,
          displayName: user?.name,
          identity: state.localParticipant?.identity,
          ...user,
        },
        receiverData: {
          ...member,
          userId: member?.userId,
          identity: member?.id,
        },
      }));
      state.isMicrophoneEnabled && (await actions.disableMicrophone());
      state.isCameraEnabled && (await actions.disableCamera());
      await initiate(member?.id);
      meetupWhisperMeet.setWhisperMeetState((pre) => ({
        ...pre,
        actionButDisable: false,
      }));
    } catch (error) {
      console.log(error);
      notification("error", "Not able to create Direct Call");
    }
  };

  // handle pin participant
  const handlePinParticipant = React.useCallback(async () => {
    try {
      await pinParticipant();
      notification("success", "Pin participant successfully");
    } catch (error) {
      console.log(error);
      notification("error", "Not able to pin participant");
    }
  }, [pinParticipant]);

  // handle unpin participant
  const handleUnPinParticipant = React.useCallback(async () => {
    try {
      await unpinParticipant();
      notification("success", " Unpin participant successfully");
    } catch (error) {
      console.log(error);
      notification("error", "Not able to unpin participant");
    }
  }, [unpinParticipant]);

  // const handleStartWhisperTest = (participantId: string) => {
  //   console.log("🔹 Initiating Whisper for:", participants);
  //   if (!actions.startWhisper) {
  //     console.error("🚨 startWhisper function not available in context!");
  //     return;
  //   }
  //   actions.startWhisper(participantId);
  // };
  //
  // const handleStopWhisperTest = (participantId: string) => {
  //   console.log("🛑 Stopping Whisper for:", participantId);
  //   if (!actions.stopWhisper) {
  //     console.error("🚨 stopWhisper function not available in context!");
  //     return;
  //   }
  //   actions.stopWhisper(participantId);
  // };

  const localAudioRef = useRef<HTMLAudioElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);

  const { room, meetup, space } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const router = useRouter();
  const { currentLibraryAccess } = useUserRoleAccess();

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

  const dotMenus = React.useMemo(() => {
    let menu: TMenu[] = [];

    if (participantState?.isAudioEnabled) {
      menu.push({
        title: "Mute",
        icon: faMicrophoneSlash,
        handler: () => mute(participant.sid),
      });
    }
    participantState?.isPinned
      ? menu.push({
          title: "Unpin Speaker",
          icon: faThumbTack,
          handler: handleUnPinParticipant,
        })
      : menu.push({
          title: "Pin Speaker",
          icon: faThumbTack,
          handler: handlePinParticipant,
        });

    return menu;
  }, [
    handlePinParticipant,
    handleUnPinParticipant,
    mute,
    participant.sid,
    participantState?.isAudioEnabled,
    participantState?.isPinned,
  ]);
  const userInfo = participant?.metadata
    ? JSON.parse((participant?.metadata as string) || "")
    : {};

  return (
    <div className={styles.singleParticipantContainer}>
      <header className={styles.singleParticipantContainer__header}>
        <div className={styles.singleParticipantContainer__leftSide}>
          <TippyTooltip
            content={
              <div className="flex items-center gap-4">
                {currentLibraryAccess?.whisper !== RoleAccessEnum.Na && (
                  <TippyTooltip content="Start Whisper">
                    <IconButton
                      icon={faEar}
                      size={25}
                      iconSize={15}
                      onClick={() => onCreateWhisperCall(userInfo)}
                    />
                  </TippyTooltip>
                )}

                <TippyTooltip content="Private Chat">
                  <IconButton
                    icon={faCommentExclamation}
                    size={25}
                    iconSize={15}
                    onClick={() =>
                      redirectStream(userInfo?.userId, userInfo?.displayName)
                    }
                  />
                </TippyTooltip>
                <TippyTooltip content="User profile">
                  <IconButton
                    icon={faCircleUser}
                    size={25}
                    iconSize={15}
                    onClick={() =>
                      router.push(
                        navigate.toSpace({
                          page: routes.library.participants,
                          keepContext: true,
                          extension: [userInfo?.userId],
                          queryParams: {},
                        }),
                      )
                    }
                  />
                </TippyTooltip>
              </div>
            }
            interactive={true}
          >
            <span>
              <Avatar src={userInfo?.image} size={38} />
            </span>
          </TippyTooltip>

          <p className={styles.singleParticipantContainer__participantName}>
            {participantState?.isPinned ? (
              <Icon
                icon={faThumbTackSolid}
                color="primary"
                style={{ rotate: "320deg" }}
              />
            ) : null}{" "}
            {getUserName(userInfo)}
          </p>
        </div>
      </header>

      <div className={styles.singleParticipantContainer__rightSide}>
        {/* <TippyTooltip content="Unmute">
                <IconButton
                  icon={faCommentLines}
                  size={32}
                  iconSize={18}
                  onClick={() => unmute(participant.sid)}
                />
              </TippyTooltip> */}

        {/* <TippyTooltip content="Start Whisper">
                <IconButton
                  icon={faEar}
                  size={32}
                  iconSize={18}
                  onClick={() => handleStartWhisperTest(participant.identity)}
                />
              </TippyTooltip> */}

        {/* <TippyTooltip content="End Whisper">
                <IconButton
                  icon={faEar}
                  size={32}
                  iconSize={18}
                  onClick={() => handleStopWhisperTest(participant.identity)}
                />
              </TippyTooltip> */}
        <Menu items={dotMenus}>
          <IconButton icon={faEllipsisVertical} size={32} iconSize={18} />
        </Menu>
        {/* <footer className={styles.singleParticipantContainer__footer}>
                <audio ref={localAudioRef} autoPlay muted />
                <audio ref={remoteAudioRef} autoPlay />
              </footer> */}
      </div>
    </div>
  );
};

export default Participants;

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
