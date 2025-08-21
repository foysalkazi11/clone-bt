"use client";
import React, { useEffect } from "react";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./MeetHome.module.scss";
import {
  MeetupParticipantProvider,
  useMeetup,
  useMeetupParticipant,
} from "@av-meetup-react/contexts";
import { ParticipantView, ScreenShareView } from "@av-meetup-react/components";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useMeetupContext } from "context/Meetup.context";
import useJoinMeetup from "../hooks/useJoinMeetup";
import MeetupUserInfoBar from "@atomic/molecules/meetupUserInfoBar/MeetupUserInfoBar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCirclePause,
  faDesktop,
  faHorizontalRule,
} from "@fortawesome/pro-solid-svg-icons";
import {
  faExpand,
  faArrowDownLeftAndArrowUpRightToCenter,
  faEllipsis,
  faUserSlash,
  faUsersSlash,
  faScreenUsers,
  faUsersViewfinder,
  faEllipsisVertical,
} from "@fortawesome/pro-light-svg-icons";
import {
  MeetupParticipantLayout,
  showHideTilesDefaultValue,
  useMeetupLayout,
} from "../../layout";
import { useParams, usePathname } from "next/navigation";
import { useUser } from "context/Auth.context";
import { useGridLayout } from "hooks/interface/meet/useGridLayout";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import {
  LocalParticipant,
  Participant,
  RemoteParticipant,
} from "livekit-client";
import imagePaths, { DEFAULT_IMAGE, getAvatarPath } from "configs/images";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
// import _ from "lodash";
import Menu, { TMenu } from "@atomic/ui/button/menu/Menu.component";
const collapseTilesHeight = "34px";

const MeetHome = () => {
  const { userMeetupStatus } = useMeetupContext();
  const { handleJoinMeet, loading, handleJoinMeetForGuest } = useJoinMeetup();
  const { state } = useMeetup();
  const { id } = useUser();

  useEffect(() => {
    try {
      if (!userMeetupStatus?.isJoined) {
        if (id) {
          handleJoinMeet();
        } else {
          handleJoinMeetForGuest();
        }
      }
    } catch (error) {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!userMeetupStatus?.isJoined) {
    return (
      <div className={styles.meetupContainer}>
        <Spinner variant="primary" size={50} />
      </div>
    );
  }
  if (userMeetupStatus?.isJoined && !state.localParticipant) {
    return <></>;
  }

  return <Layout />;
};

const Layout = () => {
  const { state } = useMeetup();
  const gridRef = React.useRef<HTMLDivElement>(null);
  const [activePresenter, setActivePresenter] = React.useState("");
  const {
    showHideTilesState,
    setShowHideTileState,
    meetupParticipantLayout,
    setMeetupParticipantLayout,
    toolbarPosition,
  } = useMeetupLayout();

  const participantShowHideMenu: TMenu[] = React.useMemo(
    () => [
      {
        title: showHideTilesState.hideAll ? "Show All" : "Hide All",
        icon: faUsersSlash,
        handler: () =>
          setShowHideTileState((pre) => ({
            ...pre,
            showVideoTilesOnly: false,
            hideAll: !pre?.hideAll,
          })),
        isSelected: showHideTilesState.hideAll,
      },
      {
        title: "Video Tiles Only",
        icon: faScreenUsers,
        handler: () =>
          setShowHideTileState((pre) => ({
            ...pre,
            hideAll: false,
            showVideoTilesOnly: !pre?.showVideoTilesOnly,
          })),
        isSelected: showHideTilesState.showVideoTilesOnly,
      },
      {
        title: "Float",
        icon: faUsersViewfinder,
        handler: () =>
          setShowHideTileState((pre) => ({ ...pre, float: !pre?.float })),
      },
    ],
    [
      setShowHideTileState,
      showHideTilesState.hideAll,
      showHideTilesState.showVideoTilesOnly,
    ],
  );

  const { layout } = useGridLayout(
    gridRef,
    1 + state?.remoteParticipant?.length,
  );
  const isMobile = useMediaQuery("sm");

  useEffect(() => {
    if (state?.presenters?.length) {
      setMeetupParticipantLayout("screenShare");
      const match = state.presenters.find(
        (p) => p.identity === activePresenter,
      );
      if (!match) {
        setActivePresenter(state.presenters[0]?.identity);
        setShowHideTileState(showHideTilesDefaultValue);
      }
    } else {
      setActivePresenter(""); // No presenter
      setMeetupParticipantLayout("grid");
      setShowHideTileState(showHideTilesDefaultValue);
    }
  }, [
    activePresenter,
    setMeetupParticipantLayout,
    setShowHideTileState,
    state.presenters,
  ]);

  // [state.localParticipant, ...(state.remoteParticipant || [])]
  if (state.presenters.length) {
    const activeScreenShareParticipant =
      state.presenters?.find(
        (screenShare) => screenShare?.identity === activePresenter,
      ) || state.presenters[0];

    const actualLayoutMode =
      meetupParticipantLayout === "pictureInPicture"
        ? "pictureInPicture"
        : "screenShare";
    const isFullScreenView = meetupParticipantLayout === "pictureInPicture";

    return (
      <div
        className={`${styles.meetupGridContainer} 
        ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--hightAdjustWithToolbar`]} 
        ${styles[`meetupGridContainer--${actualLayoutMode}`]}
        ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--${actualLayoutMode}__toolbarAttach`]}`}
        ref={gridRef}
      >
        {/* Show screen shares first */}
        {/* Show the active presenter */}
        <MeetupParticipantProvider
          key={activeScreenShareParticipant?.identity}
          participant={activeScreenShareParticipant}
        >
          <ParticipantScreenShareContainer
            activeScreen={true}
            layoutMode={actualLayoutMode}
          />
        </MeetupParticipantProvider>

        {state.presenters.length > 1 ? (
          <div
            className={`${styles.meetupGridContainer}
             ${styles[`meetupGridContainer__presentersBottomView`]}
              ${toolbarPosition === "Dock Bottom" && styles[`meetupGridContainer__presentersBottomView--whenToolbarBottom`]}
             `}
          >
            {state.presenters
              ?.filter(
                (screenShare) => screenShare?.identity !== activePresenter,
              )
              .map((screenShare, index) => (
                <div
                  key={screenShare?.identity}
                  className={`${styles[`meetupGridContainer__presentersBottomView__presenter`]}`}
                  onClick={() => setActivePresenter(screenShare?.identity)}
                >
                  <MeetupParticipantProvider participant={screenShare}>
                    <ParticipantScreenShareContainer
                      layoutMode={actualLayoutMode}
                      activeScreen={false}
                      showFullScreenIcon={false}
                    />
                  </MeetupParticipantProvider>
                </div>
              ))}
            <Icon
              className={styles.meetupGridContainer__horizontalLine}
              icon={faHorizontalRule}
              color="primary"
            />
          </div>
        ) : null}

        {/* Menu outside of participants container so it stays visible when hiding all */}
        {isFullScreenView && (
          <div
            className={`${styles.meetupGridContainer__menuTiles} ${showHideTilesState.hideAll ? styles.meetupGridContainer__menuTiles__hideAll : ""}`}
          >
            <MenuTiles
              participantLength={state?.remoteParticipant?.length + 1}
              showHideMenu={participantShowHideMenu}
            />
          </div>
        )}

        <div
          className={`${styles[`meetupGridContainer__participantContainer--inColumn`]} 
          ${isFullScreenView ? styles[`meetupGridContainer__participantContainer--inColumn--fullScreen`] : ""}
          ${isFullScreenView && showHideTilesState.hideAll ? styles[`meetupGridContainer__participantContainer--inColumn--hidden`] : ""}`}
        >
          {/* Combined participant loop */}
          {[
            // Screen sharing participants first
            ...[state.localParticipant, ...(state.remoteParticipant || [])]
              .filter(Boolean)
              .filter((p) => {
                try {
                  return p?.isScreenShareEnabled;
                } catch {
                  return false;
                }
              }),
            // Non-screen sharing participants after
            ...[state.localParticipant, ...(state.remoteParticipant || [])]
              .filter(Boolean)
              .filter((p) => {
                try {
                  return !p?.isScreenShareEnabled;
                } catch {
                  return false;
                }
              }),
          ].map((participant) => (
            <MeetupParticipantProvider
              key={participant?.identity}
              participant={participant as Participant}
            >
              <ParticipantViewContainer
                isActiveScreenShare={
                  participant?.identity ===
                  (activePresenter || activeScreenShareParticipant?.identity)
                }
                setActivePresenter={setActivePresenter}
                layoutMode={actualLayoutMode}
                isFullScreenView={isFullScreenView}
              />
            </MeetupParticipantProvider>
          ))}
        </div>
      </div>
    );
  }
  console.log({
    localParticipant: state.localParticipant,
    remoteParticipant: state.remoteParticipant,
  });

  return (
    <div
      className={`${styles.meetupGridContainer} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--hightAdjustWithToolbar`]} ${styles[`meetupGridContainer--${"normal"}`]}`}
      ref={gridRef}
    >
      {/* Combined participant loop */}
      {[state.localParticipant, ...(state.remoteParticipant || [])]
        .filter(Boolean)
        .map((participant) => (
          <MeetupParticipantProvider
            key={participant?.identity}
            participant={participant as Participant}
          >
            <ParticipantViewContainer layoutMode={meetupParticipantLayout} />
          </MeetupParticipantProvider>
        ))}
    </div>
  );
};

type ParticipantViewContainerProps = {
  containerStyle?: React.CSSProperties;
  layoutMode?: MeetupParticipantLayout;
  isActiveScreenShare?: boolean;
  setActivePresenter?: (value: React.SetStateAction<string>) => void;
  isFullScreenView?: boolean;
  isTilesCollapseView?: boolean;
};

const ParticipantViewContainer = ({
  containerStyle = {},
  isActiveScreenShare,
  setActivePresenter = () => {},
  isFullScreenView = false,
}: ParticipantViewContainerProps) => {
  const params = useParams();
  const { state } = useMeetupParticipant();
  console.log({ participantState: state.participant });

  const userInfo = state.participant?.metadata
    ? JSON.parse((state.participant?.metadata as string) || "")
    : {};
  const { showHideTilesState } = useMeetupLayout();

  const isTilesCollapseView =
    showHideTilesState.showVideoTilesOnly && !state.isVideoEnabled;
  const isHideAllView = showHideTilesState?.hideAll;
  return (
    <>
      <ParticipantView
        containerClassName={`
          ${styles.meetupGridContainer__participantContainer} 
          ${state?.isSpeaking && styles["meetupGridContainer__participantContainer--isSpeaking"]}
          ${isFullScreenView && styles["meetupGridContainer__participantContainer--fullScreenView"]}
          ${isTilesCollapseView && styles["meetupGridContainer__participantContainer--collapsed"]}
          ${isHideAllView && styles["meetupGridContainer__participantContainer--hidden"]}
         `}
        containerStyle={containerStyle}
        className={styles.meetupGridContainer__participant}
        style={{ objectFit: "cover" }}
        noVideoOverlay={
          isTilesCollapseView ? null : (
            <div
              className={`${styles.meetupGridContainer__userPlaceholder}  ${isFullScreenView && styles["meetupGridContainer__userPlaceholderFullScreen"]} `}
            >
              <Avatar
                src={
                  userInfo?.userId
                    ? imagePaths.profile(
                        params?.tenant as string,
                        userInfo?.userId,
                        "avatar",
                        true,
                      ) ||
                      userInfo?.image ||
                      DEFAULT_IMAGE
                    : "/assets/images/placeholder/guestUser.png"
                }
                className="mr-1"
                size={isFullScreenView ? 80 : 120}
              />
            </div>
          )
        }
      >
        {state.isPaused && (
          <Icon
            icon={faCirclePause}
            className={styles.meetupGridContainer__userPushIcon}
            size={24}
            color="#E7942D"
          />
        )}
        {/* {isFullScreenView && (
          <Menu items={participantShowHideMenu}>
            <IconButton
              className={styles.meetupGridContainer__userMenuIcon}
              icon={faEllipsisVertical}
            />
          </Menu>
        )} */}

        {state.isScreenShared && (
          <Icon
            icon={faDesktop}
            className={styles.meetupGridContainer__userScreenShareIcon}
            size={16}
            onClick={() => setActivePresenter(state?.identity || "")}
            color={isActiveScreenShare ? "primary" : "gray"}
          />
        )}

        <MeetupUserInfoBar
          className={styles.meetupGridContainer__userInfoBar}
          showUserImage={isTilesCollapseView}
        />
      </ParticipantView>
    </>
  );
};

const ParticipantScreenShareContainer = ({
  containerStyle = {},
  layoutMode = "grid",
  activeScreen = false,
  showFullScreenIcon,
}: ParticipantViewContainerProps & {
  activeScreen: boolean;
  showFullScreenIcon?: boolean;
}) => {
  const { state } = useMeetupParticipant();

  const userInfo: ScreenShareUserInfoProps = React.useMemo(
    () =>
      activeScreen
        ? {
            parentClassName: styles.meetupGridContainer__screenShareUserInfoTop,
            childClassName:
              styles.meetupGridContainer__screenShareUserInfoTop__userName,
            info: `${state?.title}`,
          }
        : {
            parentClassName:
              styles.meetupGridContainer__screenShareUserInfoBottom,
            childClassName:
              styles.meetupGridContainer__screenShareUserInfoBottom__userName,
            info: `${state?.title}`,
          },
    [activeScreen, state?.title],
  );

  return (
    <>
      {state?.isScreenShared && (
        <ScreenShareView
          containerClassName={`
            ${styles.meetupGridContainer__participantContainer} 
            ${styles["meetupGridContainer__participantContainer--screenSharing"]}
            ${layoutMode === "pictureInPicture" && styles["meetupGridContainer__participantContainer--fullScreenSharing"]}
          `}
          className={styles.meetupGridContainer__participant}
        >
          <ScreenShareUserInfo
            {...userInfo}
            activeScreen={activeScreen}
            showFullScreenIcon={showFullScreenIcon}
          />
        </ScreenShareView>
      )}
    </>
  );
};

type ScreenShareUserInfoProps = {
  activeScreen?: boolean;
  parentClassName?: string;
  childClassName?: string;
  info?: string;
  showFullScreenIcon?: boolean;
};

const ScreenShareUserInfo = ({
  activeScreen = false,
  childClassName = "",
  parentClassName = "",
  info = "",
  showFullScreenIcon = true,
}: ScreenShareUserInfoProps) => {
  const {
    meetupParticipantLayout,
    setMeetupParticipantLayout,
    setShowHideTileState,
  } = useMeetupLayout();
  const isFullScreenView = meetupParticipantLayout === "pictureInPicture";
  return (
    <div className={`${parentClassName} flex items-center gap-2`}>
      <Icon icon={faDesktop} />
      <span className={childClassName}>{info}</span>
      {showFullScreenIcon && (
        <Icon
          className="cursor-pointer"
          onClick={() => {
            if (isFullScreenView) {
              setMeetupParticipantLayout("screenShare");
              setShowHideTileState(showHideTilesDefaultValue);
            } else {
              setMeetupParticipantLayout("pictureInPicture");
            }
          }}
          icon={
            isFullScreenView ? faArrowDownLeftAndArrowUpRightToCenter : faExpand
          }
          // size={24}
          color="primary"
        />
      )}
    </div>
  );
};

const MenuTiles = ({
  participantLength,
  showHideMenu,
}: {
  participantLength: number;
  showHideMenu: TMenu[];
}) => {
  return (
    <div className="px-2 h-9 rounded-md bg-[var(--background-light)] flex items-center justify-between w-full shadow-md border border-[var(--border)]">
      <p className="text-sm">
        participant{" "}
        <span className="px-1 text-[12px] rounded-full bg-[var(--background-dark)]">
          {participantLength}
        </span>
      </p>
      <Menu items={showHideMenu} placement="bottom-end">
        <IconButton size={24} icon={faEllipsis} variant="outline" />
      </Menu>
    </div>
  );
};

export default MeetHome;
