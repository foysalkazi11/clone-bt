import React, { useCallback } from "react";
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
} from "@fortawesome/pro-solid-svg-icons";
import {
  faFaceSmile,
  faHand,
  faMessageQuestion,
  faRectangleXmark,
  faScreencast,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import TippyTooltip, { TippyPopover } from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import useNavigation from "hooks/useNavigation";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import routes from "routes";
import {
  MeetupParticipantProvider,
  useMeetup,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import {
  faAngleRight,
  faArrowDownFromLine,
  faArrowUpToLine,
  faEllipsisV,
  faEye,
  faToolbox,
} from "@fortawesome/pro-light-svg-icons";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import { MeetStatusEnum } from "@type/graphql";
import Button from "@atomic/atoms/Button/Button.component";
import { faMirror } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import useJoinMeetup from "./hooks/useJoinMeetup";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

import { ToolbarPositionType, useMeetupLayout } from "../layout";
import { AVMeetupModeStatus } from "@av-meetup-core/enums";
import { useMeetupContext } from "context/Meetup.context";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const toolBoxMenus: {
  name: string;
  icon: IconDefinition;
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

const withMeetupParticipantProvider = (
  WrappedComponent: React.ComponentType, // Specify the props type here
) => {
  const WrappedComponentWithDisplayName = (props: any) => {
    // Use ToolbarProps for props
    const { state } = useMeetup();
    if (!state.localParticipant) return <WrappedComponent {...props} />;
    return (
      <MeetupParticipantProvider participant={state.localParticipant}>
        <WrappedComponent {...props} />
      </MeetupParticipantProvider>
    );
  };
  WrappedComponentWithDisplayName.displayName = `WithMeetupParticipantProvider(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;
  return WrappedComponentWithDisplayName;
};

const Toolbar = () => {
  const { handleRedirect } = useJoinMeetup();
  const navigation = useNavigation();
  const router = useRouter();
  const { meetup } = useParams();
  const { state, actions, service } = useMeetup();
  const { state: participantState } = useMeetupParticipant();
  //console.log({ isPushedToolbar: participantState.isPaused });
  const pathname = usePathname();
  // const isRoom = room !== "room";
  // const isMeetup = meetup ? meetup !== "meetup" : false;
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const queryParams = useSearchParams();
  // Convert URLSearchParams to a plain object
  const queryParamsObject = Object.fromEntries(queryParams.entries());
  const { toggle } = usePanel();
  const { toolbarPosition, setToolbarPosition } = useMeetupLayout();
  const { currentMeetups } = useMeetupContext();
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  const { currentMeetup } = currentMeetups;
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(meetupId),
  //   [currentMeetups, meetupId],
  // );
  //console.log({ userInfo: participantState.userInfo });

  // console.log({
  //   toolBarPush: participantState.isPaused,
  //   toolBarIsPreview: state.isPreviewActive,
  // });
  //console.log({  });
  console.log({ currentMeetup });
  //console.log({ stateMeetup: state });

  const leaveMeetup = React.useCallback(async () => {
    try {
      await actions.leaveMeetup();
      await actions.disableCamera();
      await actions.disableMicrophone();
      handleRedirect();
    } catch (error) {
      handleRedirect();
    }
  }, [actions, handleRedirect]);

  const leaveMeetupForAll = React.useCallback(async () => {
    try {
      await actions.exitForAll((meetup as string) || "");
      await actions.disableCamera();
      await actions.disableMicrophone();
      handleUpdateMeetStatus({
        createEditMeetStream: { meetStatus: MeetStatusEnum.Closed },
        editId: (meetup as string) || "",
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
  }, [actions, meetup, handleUpdateMeetStatus, handleRedirect]);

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
    toggle("right");
  }, [router, navigation, meetup, queryParamsObject, toggle]);

  const toolbarMenus: {
    name: string;
    icon: IconDefinition;
    active?: boolean;
    handler?: () => void;
    activeColor?: string;
  }[] = React.useMemo(
    () => [
      {
        name: "Microphone",
        icon: state.isMicrophoneEnabled ? faMicrophone : faMicrophoneSlash,
        active: state.isMicrophoneEnabled,
        handler: () =>
          state.isMicrophoneEnabled
            ? actions.disableMicrophone()
            : actions.enableMicrophone(),
      },
      {
        name: "Video",
        icon: state.isCameraEnabled ? faCameraWeb : faCameraWebSlash,
        active: state.isCameraEnabled,
        handler: () =>
          state.isCameraEnabled
            ? actions.disableCamera()
            : actions.enableCamera(),
      },
      {
        name: "Screen Share",
        icon: faDesktop,
        active: state.isScreenShared,
        handler: () =>
          state.isScreenShared
            ? actions.stopScreenShare()
            : actions.startScreenShare(),
      },
      {
        name: "Board",
        icon: faChalkboard,
      },
      // {
      //   name: "Cast",
      //   icon: faScreencast,
      // },
      {
        name: "Mirror",
        icon: faMirror,
        handler: mirrorRoute,
        active: pathname.includes("/mirror"),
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
      mirrorRoute,
      pathname,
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

  React.useEffect(() => {
    if (currentMeetup?.status === AVMeetupModeStatus.Closed) {
      console.log("Meeting closed");

      leaveMeetup();
    }
  }, [currentMeetup?.status, leaveMeetup]);

  const isMd = useMediaQuery("md");
  //const isMd = false;

  return (
    <div className={styles[`${toolbarClassName}`]}>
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
              size={isMd ? 20 : 24}
              onClick={() => (menu?.handler ? menu.handler() : null)}
              className="pointer"
            />
          </i>
        </TippyTooltip>
      ))}
      <TippyPopover
        placement="bottom"
        content={
          participantState.userInfo?.permissions?.canCloseMeetForAll &&
          state.remoteParticipant.length ? (
            <LeaveMeetingPopover
              leaveMeetup={leaveMeetup}
              leaveMeetupForAll={leaveMeetupForAll}
            />
          ) : (
            ""
          )
        }
      >
        <TippyTooltip content="Close">
          <i>
            <Icon
              color={"var(--primary)"}
              icon={faRectangleXmark}
              size={isMd ? 20 : 24}
              className="pointer"
              onClick={
                participantState.userInfo?.permissions?.canCloseMeetForAll &&
                state.remoteParticipant.length
                  ? () => {}
                  : participantState.userInfo?.permissions
                        ?.canCloseMeetForAll && !state.remoteParticipant.length
                    ? leaveMeetupForAll
                    : leaveMeetup
              }
            />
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
        color="gray"
      />
    </div>
  );
};

type LeaveMeetingPopoverProps = {
  leaveMeetup: () => void;
  leaveMeetupForAll: () => void;
};

const LeaveMeetingPopover = ({
  leaveMeetup,
  leaveMeetupForAll,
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
          onClick={leaveMeetup}
        >
          {" "}
          Only Me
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
