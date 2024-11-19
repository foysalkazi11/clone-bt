import React, { useCallback } from "react";
import styles from "./Toolbar.module.scss";
import {
  faChalkboard,
  faDesktop,
  faHorizontalRule,
  faMicrophone,
  faVideo,
} from "@fortawesome/pro-solid-svg-icons";
import {
  IconDefinition,
  faEllipsisVertical,
  faFaceSmile,
  faHand,
  faMessageQuestion,
  faRectangleXmark,
  faScreencast,
} from "@fortawesome/pro-regular-svg-icons";
import Tippy, { TippyPopover } from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import routes from "routes";
import {
  MeetupParticipantProvider,
  useMeetup,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import {
  faArrowRightFromBracket,
  faDisplaySlash,
} from "@fortawesome/pro-light-svg-icons";
import TippyTooltip from "library/tippy";
import useUpdateMeetStatus from "hooks/api/useUpdateMeetStatus";
import { MeetStatusEnum } from "@type/graphql";
import Button from "@atomic/atoms/Button/Button.component";
import { faMirror } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import useJoinMeetup from "./hooks/useJoinMeetup";

const toolBoxMenus: {
  name: string;
  icon: IconDefinition;
  handler?: () => void;
}[] = [
  {
    name: "Microphone",
    icon: faMicrophone,
  },
  {
    name: "Video",
    icon: faVideo,
  },
  {
    name: "Monitor",
    icon: faDesktop,
  },
  {
    name: "Board",
    icon: faChalkboard,
  },

  {
    name: "Mirror",
    icon: faMirror,
  },
];
const withMeetupParticipantProvider = (
  WrappedComponent: React.ComponentType,
) => {
  const WrappedComponentWithDisplayName = (props: any) => {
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
  const { state, actions } = useMeetup();
  // const isRoom = room !== "room";
  // const isMeetup = meetup ? meetup !== "meetup" : false;
  const handleUpdateMeetStatus = useUpdateMeetStatus();
  const queryParams = useSearchParams();
  // Convert URLSearchParams to a plain object
  const queryParamsObject = Object.fromEntries(queryParams.entries());
  const { state: participantState, actions: participantStateActions } =
    useMeetupParticipant();
  //console.log({ userInfo: participantState. });
  //console.log({ stateMeetup: state });

  // console.log({
  //   isMicrophoneEnabled: state.isMicrophoneEnabled,
  //   isCameraEnabled: state.isCameraEnabled,
  //   isScreenShareEnabled: state.isScreenShared,
  //   localParticipant: state.localParticipant,
  //   remoteParticipant: state.remoteParticipant,
  // });

  const leaveMeetup = React.useCallback(async () => {
    try {
      await actions.leaveMeetup();
      actions.disableCamera();
      actions.disableMicrophone();
      handleRedirect();
    } catch (error) {
      handleRedirect();
    }
  }, [actions, handleRedirect]);

  const leaveMeetupForAll = React.useCallback(async () => {
    try {
      await actions.exitForAll((meetup as string) || "");
      actions.disableCamera();
      actions.disableMicrophone();
      await handleUpdateMeetStatus({ meetStatus: MeetStatusEnum.Closed });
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
  }, [router, navigation, meetup, queryParamsObject]);

  const toolbarMenus: {
    name: string;
    icon: IconDefinition;
    active?: boolean;
    handler?: () => void;
  }[] = React.useMemo(
    () => [
      {
        name: "Microphone",
        icon: faMicrophone,
        active: state.isMicrophoneEnabled,
        handler: () =>
          state.isMicrophoneEnabled
            ? actions.disableMicrophone()
            : actions.enableMicrophone(),
      },
      {
        name: "Video",
        icon: faVideo,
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
      {
        name: "Cast",
        icon: faScreencast,
      },
      {
        name: "Mirror",
        icon: faMirror,
        handler: mirrorRoute,
      },
    ],
    [
      state.isMicrophoneEnabled,
      state.isCameraEnabled,
      state.isScreenShared,
      mirrorRoute,
      actions,
    ],
  );

  return (
    <div className={styles.toolbarContainer}>
      {toolbarMenus?.map((menu) => (
        <TippyTooltip
          key={menu.name}
          // placement="top"
          content={menu?.name}
        >
          <i>
            <Icon
              color={menu?.active ? "var(--primary)" : "var(--foreground)"}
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
              size={24}
              className="pointer"
              onClick={
                participantState.userInfo?.permissions?.canCloseMeetForAll
                  ? () => {}
                  : leaveMeetup
              }
            />
          </i>
        </TippyTooltip>
      </TippyPopover>
      {/* <TippyPopover content={<ToolBox />}>
        <Icon
          color={isActive("More") ? "var(--primary)" : "var(--foreground)"}
          icon={faEllipsisVertical}
          size={24}
          style={{ cursor: "pointer" }}
        />
      </TippyPopover> */}

      <Icon
        className={styles.toolbarContainer__horizontalLine}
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
        <h3 className={styles.toolboxContainer__headerTitle}>Tools</h3>
        {/* <IconButton icon={faEllipsisVertical} variant="fade"  iconSize={18} /> */}
        <Icon icon={faEllipsisVertical} size={18} />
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
