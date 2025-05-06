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
import { DEFAULT_IMAGE, getAvatarPath } from "configs/images";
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
    if (!userMeetupStatus?.isJoined) {
      if (id) {
        handleJoinMeet();
      } else {
        handleJoinMeetForGuest();
      }
    }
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
  // console.log("presenters", state.presenters);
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
      setActivePresenter(state.presenters[0]?.identity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (state?.presenters?.length) {
      setMeetupParticipantLayout("screenShare");
    } else {
      setMeetupParticipantLayout("normal");
      setShowHideTileState(showHideTilesDefaultValue);
    }
  }, [
    setMeetupParticipantLayout,
    setShowHideTileState,
    state?.presenters?.length,
  ]);

  useEffect(() => {
    if (state?.presenters?.length) {
      setActivePresenter((prev) => {
        const match = state.presenters.find((p) => p.identity === prev);
        return match?.identity || state.presenters[0]?.identity;
      });
    } else {
      setActivePresenter(""); // No presenter
    }
  }, [state.presenters]);

  // [state.localParticipant, ...(state.remoteParticipant || [])]
  if (state.presenters.length) {
    const activeScreenShareParticipant =
      state.presenters?.find(
        (screenShare) => screenShare?.identity === activePresenter,
      ) || state.presenters[0];

    const actualLayoutMode =
      meetupParticipantLayout === "fullScreenShare"
        ? "fullScreenShare"
        : "screenShare";
    const isFullScreenView = meetupParticipantLayout === "fullScreenShare";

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
            {state.presenters.map(
              (screenShare, index) =>
                screenShare?.identity !== activePresenter && (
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
                ),
            )}
            <Icon
              className={styles.meetupGridContainer__horizontalLine}
              icon={faHorizontalRule}
              color="primary"
            />
          </div>
        ) : null}

        <div
          className={`${styles[`meetupGridContainer__participantContainer--inColumn`]} 
          ${isFullScreenView ? styles[`meetupGridContainer__participantContainer--inColumn--fullScreen`] : ""}`}
        >
          {/* Combined participant loop */}
          {isFullScreenView && (
            <MenuTiles
              participantLength={state?.remoteParticipant?.length + 1}
              showHideMenu={participantShowHideMenu}
            />
          )}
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
  layoutMode = "normal",
  isActiveScreenShare,
  setActivePresenter = () => {},
  isFullScreenView = false,
}: ParticipantViewContainerProps) => {
  const params = useParams();
  const { state } = useMeetupParticipant();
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
          ${isTilesCollapseView && "!h-9"}
          ${isHideAllView && "!opacity-0 pointer-events-none !h-0"}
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
                    ? getAvatarPath(
                        params?.tenant as string,
                        userInfo?.userId,
                        {
                          domain: true,
                          version: false,
                        },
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
  layoutMode = "normal",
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
            ${layoutMode === "fullScreenShare" && styles["meetupGridContainer__participantContainer--fullScreenSharing"]}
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
  const isFullScreenView = meetupParticipantLayout === "fullScreenShare";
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
              setMeetupParticipantLayout("fullScreenShare");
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
    <div className=" m-[5px] w-[calc(100%-10px)] px-2 h-9 rounded-md bg-[var(--background-light)] flex items-center justify-between">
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

// import React, { useEffect } from "react";
// import Spinner from "@atomic/atoms/Spinner/Spinner.component";
// import styles from "./MeetHome.module.scss";
// import {
//   MeetupParticipantProvider,
//   useMeetup,
//   useMeetupParticipant,
// } from "@av-meetup-react/contexts";
// import { ParticipantView, ScreenShareView } from "@av-meetup-react/components";
// import Avatar from "@atomic/atoms/Avatar/Avatar.component";
// import { useMeetupContext } from "context/Meetup.context";
// import useJoinMeetup from "../hooks/useJoinMeetup";
// import MeetupUserInfoBar from "@atomic/molecules/meetupUserInfoBar/MeetupUserInfoBar.component";
// import Icon from "@atomic/atoms/Icon/Icon.component";
// import {
//   faCirclePause,
//   faDesktop,
//   faHorizontalRule,
// } from "@fortawesome/pro-solid-svg-icons";
// import { useMeetupLayout } from "../../layout";
// import { useParams, usePathname } from "next/navigation";
// import { useUser } from "context/Auth.context";
// import { useGridLayout } from "hooks/interface/meet/useGridLayout";
// import { useMediaQuery } from "hooks/interface/useMediaQuery";
// import { Participant } from "livekit-client";
// import { DEFAULT_IMAGE, getAvatarPath } from "configs/images";

// type TParticipantLayout = "normal" | "screenShare" | "presenter" | "focus";

// const MeetHome = () => {
//   const { userMeetupStatus } = useMeetupContext();
//   const { handleJoinMeet, loading, handleJoinMeetForGuest } = useJoinMeetup();
//   const { state } = useMeetup();
//   const { id } = useUser();

//   // console.log({
//   //   localParticipant: state.localParticipant,
//   //   remoteParticipant: state.remoteParticipant,
//   // });

//   //console.log({ userMeetupStatus });

//   useEffect(() => {
//     if (!userMeetupStatus?.isJoined) {
//       if (id) {
//         handleJoinMeet();
//       } else {
//         handleJoinMeetForGuest();
//       }
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // Determine if it's a single participant view
//   // const isSingleParticipant = state.remoteParticipant.length === 0;

//   if (!userMeetupStatus?.isJoined) {
//     return (
//       <div className={styles.meetupContainer}>
//         <Spinner variant="primary" size={50} />
//       </div>
//     );
//   }
//   if (userMeetupStatus?.isJoined && !state.localParticipant) {
//     return <></>;
//   }

//   return <Layout />;
// };

// const Layout = () => {
//   const { state } = useMeetup();
//   const gridRef = React.useRef<HTMLDivElement>(null);
//   const [layoutMode, setLayoutMode] =
//     React.useState<TParticipantLayout>("normal");
//   // console.log("presenters", state.presenters);
//   const [activePresenter, setActivePresenter] = React.useState("");
//   const { toolbarPosition, setToolbarPosition } = useMeetupLayout();
//   const { layout } = useGridLayout(
//     gridRef,
//     1 + state?.remoteParticipant?.length,
//   );
//   //console.log({ layout });
//   const isMobile = useMediaQuery("sm");

//   useEffect(() => {
//     if (state?.presenters?.length) {
//       setActivePresenter(state.presenters[0]?.identity);
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   if (state.presenters.length) {
//     const activeScreenShareParticipant =
//       state.presenters?.find(
//         (screenShare) => screenShare?.identity === activePresenter,
//       ) || state.presenters[0];
//     return (
//       <div
//         className={`${styles.meetupGridContainer} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--hightAdjustWithToolbar`]} ${styles[`meetupGridContainer--screenShare`]} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--screenShare__toolbarAttach`]}`}
//         ref={gridRef}
//       >
//         {/* Show screen shares first */}
//         {/* Show the active presenter */}
//         <MeetupParticipantProvider
//           key={activeScreenShareParticipant?.identity}
//           participant={activeScreenShareParticipant}
//         >
//           <ParticipantScreenShareContainer
//             activeScreen={true}
//             layoutMode={layoutMode}
//           />
//         </MeetupParticipantProvider>

//         {state.presenters.length > 1 ? (
//           <div
//             className={`${styles.meetupGridContainer}
//              ${styles[`meetupGridContainer__presentersBottomView`]}
//               ${toolbarPosition === "Dock Bottom" && styles[`meetupGridContainer__presentersBottomView--whenToolbarBottom`]}
//              `}
//           >
//             {state.presenters.map(
//               (screenShare, index) =>
//                 screenShare?.identity !== activePresenter && (
//                   <div
//                     key={screenShare?.identity}
//                     className={`${styles[`meetupGridContainer__presentersBottomView__presenter`]}`}
//                     //onMouseEnter={() => setActivePresenter(index)} // Set active presenter on hover
//                     onClick={() => setActivePresenter(screenShare?.identity)} // Set active presenter on click
//                   >
//                     <MeetupParticipantProvider participant={screenShare}>
//                       <ParticipantScreenShareContainer
//                         layoutMode={layoutMode}
//                         activeScreen={false}
//                       />
//                     </MeetupParticipantProvider>
//                   </div>
//                 ),
//             )}
//             <Icon
//               className={styles.meetupGridContainer__horizontalLine}
//               icon={faHorizontalRule}
//               color="primary"
//             />
//           </div>
//         ) : null}

//         <div
//           className={`${styles["meetupGridContainer__participantContainer--inColumn"]}`}
//         >
//           {/* Combined participant loop */}
//           {[
//             // Screen sharing participants first
//             ...[state.localParticipant, ...(state.remoteParticipant || [])]
//               .filter(Boolean)
//               .filter((p) => {
//                 try {
//                   //@ts-ignore
//                   // const metadata = p.metadata ? JSON.parse(p.metadata) : {};
//                   return p?.isScreenShareEnabled;
//                 } catch {
//                   return false;
//                 }
//               }),
//             // Non-screen sharing participants after
//             ...[state.localParticipant, ...(state.remoteParticipant || [])]
//               .filter(Boolean)
//               .filter((p) => {
//                 try {
//                   //@ts-ignore
//                   // const metadata = p.metadata ? JSON.parse(p.metadata) : {};
//                   return !p?.isScreenShareEnabled;
//                 } catch {
//                   return false;
//                 }
//               }),
//           ].map((participant) => (
//             <MeetupParticipantProvider
//               key={participant?.identity}
//               participant={participant as Participant}
//             >
//               <ParticipantViewContainer
//                 isActiveScreenShare={
//                   participant?.identity ===
//                   (activePresenter || activeScreenShareParticipant?.identity)
//                 }
//                 setActivePresenter={setActivePresenter}
//                 layoutMode={layoutMode}
//               />
//             </MeetupParticipantProvider>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       className={`${styles.meetupGridContainer} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--hightAdjustWithToolbar`]} ${styles[`meetupGridContainer--${"normal"}`]}`}
//       ref={gridRef}
//     >
//       {/* Combined participant loop */}
//       {[state.localParticipant, ...(state.remoteParticipant || [])]
//         .filter(Boolean)
//         .map((participant) => (
//           <MeetupParticipantProvider
//             key={participant?.identity}
//             participant={participant as Participant}
//           >
//             <ParticipantViewContainer layoutMode={layoutMode} />
//           </MeetupParticipantProvider>
//         ))}
//     </div>
//   );
// };

// type ParticipantViewContainerProps = {
//   containerStyle?: React.CSSProperties;
//   layoutMode?: TParticipantLayout;
//   isActiveScreenShare?: boolean;
//   setActivePresenter?: (value: React.SetStateAction<string>) => void;
// };

// const ParticipantViewContainer = ({
//   containerStyle = {},
//   layoutMode = "normal",
//   isActiveScreenShare,
//   setActivePresenter = () => {},
// }: ParticipantViewContainerProps) => {
//   const params = useParams();
//   const { state } = useMeetupParticipant();
//   // const { service, state: meetupState } = useMeetup();
//   const userInfo = state.participant?.metadata
//     ? JSON.parse((state.participant?.metadata as string) || "")
//     : {};

//   // const pathname = usePathname();
//   // console.log({ userInfo });

//   return (
//     <>
//       <ParticipantView
//         containerClassName={`${styles.meetupGridContainer__participantContainer} ${state?.isSpeaking && styles["meetupGridContainer__participantContainer--isSpeaking"]} `}
//         containerStyle={containerStyle}
//         className={styles.meetupGridContainer__participant}
//         style={{ objectFit: "cover" }}
//         noVideoOverlay={
//           <div className={styles.meetupGridContainer__userPlaceholder}>
//             <Avatar
//               src={
//                 userInfo?.userId
//                   ? getAvatarPath(params?.tenant as string, userInfo?.userId, {
//                       domain: true,
//                       version: false,
//                     }) ||
//                     userInfo?.image ||
//                     DEFAULT_IMAGE
//                   : "/assets/images/placeholder/guestUser.png"
//               }
//               className="mr-1"
//               size={120}
//             />
//             {/* <Avatar src={userInfo?.image} size={120} /> */}
//           </div>
//         }
//       >
//         {state.isPaused && (
//           <Icon
//             icon={faCirclePause}
//             className={styles.meetupGridContainer__userPushIcon}
//             size={24}
//             color="#E7942D"
//           />
//         )}
//         {state.isScreenShared && (
//           <Icon
//             icon={faDesktop}
//             className={styles.meetupGridContainer__userScreenShareIcon}
//             size={16}
//             // iconSize={16}
//             // iconColor={isActiveScreenShare ? "primary" : undefined}
//             // variant={isActiveScreenShare ? "primary" : "fade"}
//             onClick={() => setActivePresenter(state?.identity || "")}
//             color={isActiveScreenShare ? "primary" : "gray"}
//           />
//         )}

//         <MeetupUserInfoBar
//           className={styles.meetupGridContainer__userInfoBar}
//           // userInfo={userInfo}
//         />
//       </ParticipantView>
//     </>
//   );
// };
// const ParticipantScreenShareContainer = ({
//   containerStyle = {},
//   layoutMode = "normal",
//   activeScreen = false,
// }: ParticipantViewContainerProps & { activeScreen: boolean }) => {
//   const { state } = useMeetupParticipant();

//   const userInfo: ScreenShareUserInfoProps = React.useMemo(
//     () =>
//       activeScreen
//         ? {
//             parentClassName: styles.meetupGridContainer__screenShareUserInfoTop,
//             childClassName:
//               styles.meetupGridContainer__screenShareUserInfoTop__userName,
//             info: `${state?.title}`,
//           }
//         : {
//             parentClassName:
//               styles.meetupGridContainer__screenShareUserInfoBottom,
//             childClassName:
//               styles.meetupGridContainer__screenShareUserInfoBottom__userName,
//             info: `${state?.title}`,
//           },
//     [activeScreen, state?.title],
//   );

//   return (
//     <>
//       {state?.isScreenShared && (
//         <ScreenShareView
//           containerClassName={`${styles.meetupGridContainer__participantContainer} ${styles["meetupGridContainer__participantContainer--screenSharing"]}`}
//           className={styles.meetupGridContainer__participant}
//         >
//           <ScreenShareUserInfo {...userInfo} activeScreen={activeScreen} />
//         </ScreenShareView>
//       )}
//     </>
//   );
// };

// type ScreenShareUserInfoProps = {
//   activeScreen?: boolean;
//   parentClassName?: string;
//   childClassName?: string;
//   info?: string;
// };

// const ScreenShareUserInfo = ({
//   activeScreen = false,
//   childClassName = "",
//   parentClassName = "",
//   info = "",
// }: ScreenShareUserInfoProps) => {
//   return (
//     <div className={`${parentClassName} flex items-center gap-2`}>
//       {<Icon icon={faDesktop} />}

//       <span className={childClassName}>{info}</span>
//     </div>
//   );
// };

// export default MeetHome;
