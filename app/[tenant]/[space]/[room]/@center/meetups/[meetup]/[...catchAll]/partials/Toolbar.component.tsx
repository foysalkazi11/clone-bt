"use client";
import React, { useCallback, useState } from "react";
import styles from "./Toolbar.module.scss";
import {
  faCameraWeb,
  faCameraWebSlash,
  faChalkboard,
  faCirclePause,
  faDesktop,
  faHorizontalRule,
  faMicrophone,
  faMicrophoneSlash,
  faVideoSlash,
} from "@fortawesome/pro-solid-svg-icons";
import {
  faFaceSmile,
  faHand,
  faMessageQuestion,
  faRecordVinyl,
  faRectangleXmark,
  faScreencast,
  faSpinner,
} from "@fortawesome/pro-regular-svg-icons";
import TippyTooltip, { TippyPopover } from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
import useNavigation from "hooks/useNavigation";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import routes from "routes";
import { useMeetup, useMeetupParticipant } from "@av-meetup-react/contexts";
import {
  faAngleRight,
  faArrowDownFromLine,
  faArrowUpToLine,
  faEllipsisV,
  faEye,
  faToolbox,
  faVideoCamera,
} from "@fortawesome/pro-light-svg-icons";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import { MeetStatusEnum, RoleAccessEnum } from "@type/graphql";
import Button from "@atomic/ui/button/default/Button.component";
import { faMirror } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import useJoinMeetup from "./hooks/useJoinMeetup";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { ToolbarPositionType, useMeetupLayout } from "../layout";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useRoomDisconnect } from "@av-meetup-react/hooks/useRoomDisconnect";
import withMeetupParticipantProvider from "@atomic/hoc/meetup/withMeetupParticipantProvider";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { useLogger } from "@av-meetup-react/hooks/useLogger";
import { useMeetupContext } from "../../../../../../../../../context/Meetup.context";
import { useRecording } from "./recording/useRecording";
import { useRecordingContext } from "./recording/RecordingProvider.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const toolBoxMenus: {
  name: string;
  icon: TFontawesomeIcon;
  handler?: () => void;
}[] = [
  {
    name: "Monitor",
    icon: faDesktop,
  },
  {
    name: "Board",
    icon: faChalkboard,
  },
  {
    name: "Cast",
    icon: faScreencast,
  },

  {
    name: "Question",
    icon: faMessageQuestion,
  },
  {
    name: "Smile",
    icon: faFaceSmile,
  },
  {
    name: "Hand",
    icon: faHand,
  },
];

const Toolbar = () => {
  const navigation = useNavigation();
  const router = useRouter();
  const { meetup, space } = useParams();
  const { state, actions, service } = useMeetup();
  const { state: participantState } = useMeetupParticipant();
  const { handleRedirect, handleLeaveMeetup, handleEndMeetupForAll } =
    useJoinMeetup(meetup as string);
  const { currentLibraryAccess } = useUserRoleAccess();
  const pathname = usePathname();
  // const isRoom = room !== "room";
  // const isMeetup = meetup ? meetup !== "meetup" : false;
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const queryParams = useSearchParams();
  // Convert URLSearchParams to a plain object
  const queryParamsObject = Object.fromEntries(queryParams.entries());
  const { currentMeetups, switchingMeetup, updateUserMeetupStatus } = useMeetupContext();
  const currentMeetup = React.useMemo(
    () => currentMeetups?.findMeetup(meetup as string),
    [currentMeetups, meetup],
  );
  const { toolbarPosition, setToolbarPosition, isMeetupHide } =
    useMeetupLayout();
  const { modalState, setIsOpenModal, openRecordingSetup } =
    useRecordingContext();
  const [leaveMeetupLoading, setLeaveMeetupLoading] = useState(false);

  // logger.log("state in toolbarPosition", state);

  const leaveMeetup = React.useCallback(async () => {
    try {
      setLeaveMeetupLoading(true);
      // await handleLeaveMeetup();
      await service?.kickTheMeetupParticipant(meetup as string);
      setLeaveMeetupLoading(false);
      updateUserMeetupStatus({
        isPreviewed: false,
        isJoined: false,
      });
      // await currentMeetups.handleGetMeetups();
      handleRedirect();
    } catch (error) {
      console.error(error);
      setLeaveMeetupLoading(false);
      handleRedirect();
    } finally {
      setLeaveMeetupLoading(false);
    }
  }, [service, meetup, handleRedirect]);

  const leaveMeetupForAll = React.useCallback(async () => {
    try {
      await handleEndMeetupForAll();
      await handleUpdateMeetStatus({
        createEditMeetStream: { meetStatus: MeetStatusEnum.Closed },
        editId: (meetup as string) || "",
      });
      updateUserMeetupStatus({
        isPreviewed: false,
        isJoined: false,
      });
      // service?.updateMeetup({
      //   endTime: new Date(),
      //   id: (meetup as string) || "",
      //   status: AVMeetupModeStatus.Closed,
      // });
      handleRedirect();
    } catch (error) {
      handleRedirect();
    }
  }, [handleEndMeetupForAll, handleUpdateMeetStatus, meetup, handleRedirect]);

  const mirrorRoute = useCallback(() => {
    router.push(
      navigation.toSpace({
        page: routes.library.meetups,
        extension: [meetup as string, "mirror"],
        queryParams: {
          ...queryParamsObject,
        },
      }),
    );
    // toggle("right");
  }, [router, navigation, meetup, queryParamsObject]);

  const handleStartRecording = useCallback(() => {
    service
      ?.startRecording({
        meetupId: meetup as string,
        title: currentMeetup!.title,
      })
      .then((result) => {
        console.log("Recording started:", result.egressId);
      })
      .catch((error) => {
        console.error("Failed to start recording:", error);
      });
  }, [service, meetup, currentMeetup]);

  const handleStopRecording = useCallback(() => {
    if (!meetup) return;

    service
      ?.stopRecording({ meetupId: meetup as string })
      .then((result) => {
        console.log("Recording stopped:", result.message);
      })
      .catch((error) => {
        console.error("Failed to stop recording:", error);
      });
  }, [service, meetup]);

  const toolbarMenus: {
    name: string;
    icon: TFontawesomeIcon;
    active?: boolean;
    handler?: () => void;
    activeColor?: string;
  }[] = React.useMemo(
    () => [
      {
        name: "Microphone",
        icon: state.isMicrophoneEnabled ? faMicrophone : faMicrophoneSlash,
        active: state.isMicrophoneEnabled,
        handler: () => {
          // logger.log("Microphone toggled", state.isMicrophoneEnabled);
          state.isMicrophoneEnabled
            ? actions.disableMicrophone()
            : actions.enableMicrophone();
        },
      },
      {
        name: "Video",
        icon: state.isCameraEnabled ? faCameraWeb : faCameraWebSlash,
        active: state.isCameraEnabled,
        handler: () => {
          // logger.log("Camera enabled:", state.isCameraEnabled);
          state.isCameraEnabled
            ? actions.disableCamera()
            : actions.enableCamera();
        },
      },
      ...(currentLibraryAccess?.shareScreen !== RoleAccessEnum.Na
        ? [
            {
              name: "Screen Share",
              icon: faDesktop,
              active: state.isScreenShared,
              handler: () =>
                state.isScreenShared
                  ? actions.stopScreenShare()
                  : actions.startScreenShare(),
            },
          ]
        : []),
      {
        name: "Mirror",
        icon: faMirror,
        handler: mirrorRoute,
        active: pathname.includes("/mirror"),
      },
      {
        name: state.isRecording ? "Stop Recording" : "Start Recording",
        icon: faRecordVinyl,
        handler: openRecordingSetup,
        active: state.isRecording,
        activeColor: "rgb(239 68 68/1)",
      },
      {
        name: "Pause",
        icon: faCirclePause,
        handler: () =>
          participantState.isPaused ? actions.resume() : actions.pause(true),
        active: participantState.isPaused,
        activeColor: "#E7942D",
      },
    ],
    [
      state.isMicrophoneEnabled,
      state.isCameraEnabled,
      state.isScreenShared,
      state.isRecording,
      currentLibraryAccess?.shareScreen,
      mirrorRoute,
      pathname,
      openRecordingSetup,
      participantState.isPaused,
      actions,
    ],
  );

  const toolbarDotMenus: TMenu[] = React.useMemo(
    () => [
      {
        title: "Toolbar",
        icon: faAngleRight,
        submenu: [
          {
            title: "Show - Hide" as ToolbarPositionType,
            icon: faEye,
            isSelected: "Show - Hide" === toolbarPosition,
            handler: (value) =>
              setToolbarPosition(value?.title as ToolbarPositionType),
          },
          {
            title: "Dock Top" as ToolbarPositionType,
            icon: faArrowUpToLine,
            isSelected: "Dock Top" === toolbarPosition,
            handler: (value) =>
              setToolbarPosition(value?.title as ToolbarPositionType),
          },
          {
            title: "Dock Bottom" as ToolbarPositionType,
            icon: faArrowDownFromLine,
            isSelected: "Dock Bottom" === toolbarPosition,
            handler: (value) =>
              setToolbarPosition(value?.title as ToolbarPositionType),
          },
        ],
      },
      {
        title: "More Tools",
        icon: faToolbox,
        component: <ToolBox />,
      },
    ],
    [setToolbarPosition, toolbarPosition],
  );

  const toolbarClassName: string = React.useMemo(() => {
    let className = "";
    if (toolbarPosition === "Show - Hide") {
      className = `toolbarContainer`;
    }
    if (toolbarPosition === "Dock Top") {
      className = `toolbarTopContainer`;
    }
    if (toolbarPosition === "Dock Bottom") {
      className = `toolbarBottomContainer`;
    }
    return className;
  }, [toolbarPosition]);

  useRoomDisconnect(() => {
    console.log("Meeting closed");
    // if (!switchingMeetup.isSwitching) {
    //   leaveMeetup();
    // }
  });

  const isMd = useMediaQuery("md");
  //const isMd = false;

  return (
    <div
      className={`${styles[`${toolbarClassName}`]} ${isMeetupHide && "hover:!bg-[var(--background-dark)]"}`}
    >
      {toolbarMenus?.map((menu) => (
        <TippyTooltip
          key={menu.name}
          // placement="top"
          content={menu?.name}
        >
          <i>
            <Icon
              color={
                menu?.active
                  ? menu.activeColor || "var(--primary)"
                  : "var(--foreground)"
              }
              icon={menu.icon}
              size={24}
              onClick={() => (menu?.handler ? menu.handler() : null)}
              className="pointer"
            />
          </i>
        </TippyTooltip>
      ))}
      <TippyPopover
        placement="bottom"
        content={
          participantState.userInfo?.permissions?.canCloseMeetForAll ? (
            <LeaveMeetingPopover
              leaveMeetup={leaveMeetup}
              leaveMeetupForAll={leaveMeetupForAll}
              leaveMeetupLoading={leaveMeetupLoading}
            />
          ) : (
            ""
          )
        }
      >
        <TippyTooltip content="Close">
          <i>
            {leaveMeetupLoading ? (
              <Spinner size={isMd ? 20 : 24} variant="primary" />
            ) : (
              <Icon
                color={"var(--primary)"}
                icon={faRectangleXmark}
                size={isMd ? 20 : 24}
                className="pointer"
                onClick={
                  participantState.userInfo?.permissions?.canCloseMeetForAll
                    ? () => {}
                    : leaveMeetup
                }
              />
            )}
          </i>
        </TippyTooltip>
      </TippyPopover>
      <Menu items={toolbarDotMenus}>
        <IconButton size={isMd ? 24 : 32} icon={faEllipsisV} />
      </Menu>

      {/* <TippyPopover content={<ToolBox />}>
        <Icon
          color={isActive("More") ? "var(--primary)" : "var(--foreground)"}
          icon={faEllipsisVertical}
          size={24}
          style={{ cursor: "pointer" }}
        />
      </TippyPopover> */}

      <Icon
        className={styles[`${toolbarClassName}__horizontalLine`]}
        icon={faHorizontalRule}
        color="primary"
      />
    </div>
  );
};

type LeaveMeetingPopoverProps = {
  leaveMeetup: () => void;
  leaveMeetupForAll: () => void;
  leaveMeetupLoading: boolean;
};

const LeaveMeetingPopover = ({
  leaveMeetup,
  leaveMeetupForAll,
  leaveMeetupLoading,
}: LeaveMeetingPopoverProps) => {
  // const { state, actions, service } = useMeetup();
  // const { state: participantState, actions: participantStateActions } =
  //   useMeetupParticipant();

  return (
    <div className={styles.leaveMeetingPopover}>
      <p className={styles.leaveMeetingPopover__title}>
        Are you sure you want to leave this meeting?
      </p>
      <div className={styles.leaveMeetingPopover__actions}>
        <Button
          butSize="lg"
          variant="contained"
          color="primary"
          disabled={leaveMeetupLoading}
          onClick={leaveMeetup}
        >
          {leaveMeetupLoading ? "Leaving..." : "Only Me"}
        </Button>
        <Button
          butSize="lg"
          variant="outlined"
          color="primary"
          onClick={leaveMeetupForAll}
        >
          {" "}
          For All
        </Button>
      </div>
    </div>
  );
};

const ToolBox = () => {
  return (
    <div className={styles.toolboxContainer}>
      <div className={styles.toolboxContainer__header}>
        <h3 className={styles.toolboxContainer__headerTitle}>Toolbox</h3>
        {/* <IconButton icon={faEllipsisVertical} variant="fade"  iconSize={20} /> */}
        {/* <IconButton icon={faTimes} variant="fade" /> */}
      </div>
      <div className={styles.toolboxContainer__toolbox}>
        {toolBoxMenus?.map((menu) => (
          <Icon key={menu.name} icon={menu.icon} size={24} />
        ))}
      </div>
    </div>
  );
};

const EnhanceToolbar = withMeetupParticipantProvider(Toolbar);

export default EnhanceToolbar;
