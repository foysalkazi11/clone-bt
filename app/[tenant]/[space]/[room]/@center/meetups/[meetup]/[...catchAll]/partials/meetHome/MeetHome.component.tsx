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
import { useMeetupLayout } from "../../layout";
import { useParams, usePathname } from "next/navigation";
import { useUser } from "context/Auth.context";
import { useGridLayout } from "hooks/interface/meet/useGridLayout";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Participant } from "livekit-client";
import {
  CarouselContainer,
  CarouselItem,
} from "@atomic/molecules/carousel/Carousel.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { DEFAULT_IMAGE, getAvatarPath } from "configs/images";

type TParticipantLayout = "normal" | "screenShare" | "presenter" | "focus";

const MeetHome = () => {
  const { userMeetupStatus } = useMeetupContext();
  const { handleJoinMeet, loading, handleJoinMeetForGuest } = useJoinMeetup();
  const { state } = useMeetup();
  const { id } = useUser();

  // console.log({
  //   localParticipant: state.localParticipant,
  //   remoteParticipant: state.remoteParticipant,
  // });

  //console.log({ userMeetupStatus });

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

  // Determine if it's a single participant view
  // const isSingleParticipant = state.remoteParticipant.length === 0;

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
  const [layoutMode, setLayoutMode] =
    React.useState<TParticipantLayout>("normal");
  console.log("presenters", state.presenters);
  const [activePresenter, setActivePresenter] = React.useState("");
  const { toolbarPosition, setToolbarPosition } = useMeetupLayout();
  const { layout } = useGridLayout(
    gridRef,
    1 + state?.remoteParticipant?.length,
  );
  //console.log({ layout });
  const isMobile = useMediaQuery("sm");

  // i commented it out
  // useEffect(() => {
  //   if (state?.presenters?.length) {
  //     setActivePresenter(state.presenters[0]?.identity);
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  useEffect(() => {
    if (state?.presenters?.length) {
      setActivePresenter((prev) => {
        const match = state.presenters.find(p => p.identity === prev);
        return match?.identity || state.presenters[0]?.identity;
      });
    } else {
      setActivePresenter(""); // No presenter
    }
  }, [state.presenters]);
  

  if (state.presenters.length) {
    const activeScreenShareParticipant =
      state.presenters?.find(
        (screenShare) => screenShare?.identity === activePresenter,
      ) || state.presenters[0];
    return (
      <div
        className={`${styles.meetupGridContainer} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--hightAdjustWithToolbar`]} ${styles[`meetupGridContainer--screenShare`]} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--screenShare__toolbarAttach`]}`}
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
            layoutMode={layoutMode}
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
                    //onMouseEnter={() => setActivePresenter(index)} // Set active presenter on hover
                    onClick={() => setActivePresenter(screenShare?.identity)} // Set active presenter on click
                  >
                    <MeetupParticipantProvider participant={screenShare}>
                      <ParticipantScreenShareContainer
                        layoutMode={layoutMode}
                        activeScreen={false}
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
          className={`${styles["meetupGridContainer__participantContainer--inColumn"]}`}
        >
          {/* Combined participant loop */}
          {[
            // Screen sharing participants first
            ...[state.localParticipant, ...(state.remoteParticipant || [])]
              .filter(Boolean)
              .filter((p) => {
                try {
                  //@ts-ignore
                  // const metadata = p.metadata ? JSON.parse(p.metadata) : {};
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
                  //@ts-ignore
                  // const metadata = p.metadata ? JSON.parse(p.metadata) : {};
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
                layoutMode={layoutMode}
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
            <ParticipantViewContainer layoutMode={layoutMode} />
          </MeetupParticipantProvider>
        ))}
    </div>
  );
};

type ParticipantViewContainerProps = {
  containerStyle?: React.CSSProperties;
  layoutMode?: TParticipantLayout;
  isActiveScreenShare?: boolean;
  setActivePresenter?: (value: React.SetStateAction<string>) => void;
};

const ParticipantViewContainer = ({
  containerStyle = {},
  layoutMode = "normal",
  isActiveScreenShare,
  setActivePresenter = () => {},
}: ParticipantViewContainerProps) => {
  const params = useParams();
  const { state } = useMeetupParticipant();
  const { service, state: meetupState } = useMeetup();
  const userInfo = state.participant?.metadata
    ? JSON.parse((state.participant?.metadata as string) || "")
    : {};
  // const pathname = usePathname();
  // console.log({ userInfo });

  return (
    <>
      <ParticipantView
        containerClassName={`${styles.meetupGridContainer__participantContainer} ${state?.isSpeaking && styles["meetupGridContainer__participantContainer--isSpeaking"]} `}
        containerStyle={containerStyle}
        className={styles.meetupGridContainer__participant}
        style={{ objectFit: "cover" }}
        noVideoOverlay={
          <div className={styles.meetupGridContainer__userPlaceholder}>
            <Avatar
              src={
                getAvatarPath(params?.tenant as string, userInfo?.userId, {
                  domain: true,
                  version: false,
                }) ||
                userInfo?.image ||
                DEFAULT_IMAGE
              }
              className="mr-1"
              size={120}
            />
            {/* <Avatar src={userInfo?.image} size={120} /> */}
          </div>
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
        {state.isScreenShared && (
          <Icon
            icon={faDesktop}
            className={styles.meetupGridContainer__userScreenShareIcon}
            size={16}
            // iconSize={16}
            // iconColor={isActiveScreenShare ? "primary" : undefined}
            // variant={isActiveScreenShare ? "primary" : "fade"}
            onClick={() => setActivePresenter(state?.identity || "")}
            color={isActiveScreenShare ? "primary" : "gray"}
          />
        )}

        <MeetupUserInfoBar
          className={styles.meetupGridContainer__userInfoBar}
        />
      </ParticipantView>

      {/* {state?.isScreenShared && (
        <ScreenShareView
          containerClassName={`${styles.meetupGridContainer__participantContainer} ${styles["meetupGridContainer__participantContainer--screenSharing"]}`}
          className={styles.meetupGridContainer__participant}
        />
      )} */}
    </>
  );
};
const ParticipantScreenShareContainer = ({
  containerStyle = {},
  layoutMode = "normal",
  activeScreen = false,
}: ParticipantViewContainerProps & { activeScreen: boolean }) => {
  const { state } = useMeetupParticipant();

  console.log("📺 ParticipantScreenShareContainer Rendered");
  console.log("🧠 activeScreen:", activeScreen);
  console.log("📦 useMeetupParticipant state:", state);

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
  console.log("🎨 Computed userInfo:", userInfo);

  return (
    <>
      {state?.isScreenShared && (
        <ScreenShareView
          containerClassName={`${styles.meetupGridContainer__participantContainer} ${styles["meetupGridContainer__participantContainer--screenSharing"]}`}
          className={styles.meetupGridContainer__participant}
        >
          <ScreenShareUserInfo {...userInfo} activeScreen={activeScreen} />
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
};

const ScreenShareUserInfo = ({
  activeScreen = false,
  childClassName = "",
  parentClassName = "",
  info = "",
}: ScreenShareUserInfoProps) => {
  return (
    <div className={`${parentClassName} flex items-center gap-2`}>
      {<Icon icon={faDesktop} />}

      <span className={childClassName}>{info}</span>
    </div>
  );
};

export default MeetHome;
