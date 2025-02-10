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
import { usePathname } from "next/navigation";
import { useUser } from "context/Auth.context";
import { useGridLayout } from "hooks/interface/meet/useGridLayout";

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
  // console.log("presenters", state.presenters);
  const [activePresenter, setActivePresenter] = React.useState(0);
  const { toolbarPosition, setToolbarPosition } = useMeetupLayout();
  const { layout } = useGridLayout(
    gridRef,
    1 + state?.remoteParticipant?.length,
  );
  console.log({ layout });

  if (state.presenters.length) {
    return (
      <div
        className={`${styles.meetupGridContainer} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--hightAdjustWithToolbar`]} ${styles[`meetupGridContainer--screenShare`]} ${(toolbarPosition === "Dock Top" || toolbarPosition === "Dock Bottom") && styles[`meetupGridContainer--screenShare__toolbarAttach`]}`}
        ref={gridRef}
      >
        {/* Show screen shares first */}
        {/* Show the active presenter */}
        <MeetupParticipantProvider
          key={
            state.presenters[activePresenter]?.identity ||
            state.presenters[0]?.identity
          }
          participant={
            state.presenters[activePresenter]
              ? state.presenters[activePresenter]
              : state.presenters[0]
          }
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
                index !== activePresenter && (
                  <div
                    key={screenShare?.identity}
                    className={`${styles[`meetupGridContainer__presentersBottomView__presenter`]}`}
                    //onMouseEnter={() => setActivePresenter(index)} // Set active presenter on hover
                    onClick={() => setActivePresenter(index)} // Set active presenter on click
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
          {state.localParticipant && (
            <MeetupParticipantProvider participant={state.localParticipant}>
              <ParticipantViewContainer layoutMode={layoutMode} />
            </MeetupParticipantProvider>
          )}
          {state.remoteParticipant &&
            state.remoteParticipant.map((participant, index) => (
              <MeetupParticipantProvider
                key={participant?.identity}
                participant={participant}
              >
                <ParticipantViewContainer layoutMode={layoutMode} />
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
      {/* Show normal layout when no screen sharing */}
      {state.localParticipant && (
        <MeetupParticipantProvider participant={state.localParticipant}>
          <ParticipantViewContainer layoutMode={layoutMode} />
        </MeetupParticipantProvider>
      )}
      {state.remoteParticipant &&
        state.remoteParticipant.map((participant, index) => (
          <MeetupParticipantProvider
            key={participant?.identity}
            participant={participant}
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
};

const ParticipantViewContainer = ({
  containerStyle = {},
  layoutMode = "normal",
}: ParticipantViewContainerProps) => {
  const { state } = useMeetupParticipant();
  const { service, state: meetupState } = useMeetup();
  const userInfo = state.participant?.metadata
    ? JSON.parse((state.participant?.metadata as string) || "")
    : {};
  const pathname = usePathname();
  // console.log({
  //   meetHomePush: state.isPaused,
  //   meetHomePreview: meetupState.isPreviewActive,
  // });

  // console.log("meetHomeUserInfo", state.userInfo);

  // React.useEffect(()=>{
  //   if (state.userInfo.permissions.canCloseMeetForAll) {
  //     service?.updateMeetup({startTime:new Date()})
  //   }
  // // eslint-disable-next-line react-hooks/exhaustive-deps
  // },[])
  //console.log({ isPushedActive: state.isPaused });

  return (
    <>
      <ParticipantView
        containerClassName={`${styles.meetupGridContainer__participantContainer} ${state?.isSpeaking && styles["meetupGridContainer__participantContainer--isSpeaking"]} `}
        containerStyle={containerStyle}
        className={styles.meetupGridContainer__participant}
        style={{ objectFit: "cover" }}
        noVideoOverlay={
          <div className={styles.meetupGridContainer__userPlaceholder}>
            <Avatar src={userInfo?.image} size={120} />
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
    <div className={`${parentClassName} d-flex ai-center gap-10`}>
      {activeScreen && <Icon icon={faDesktop} />}

      <span className={childClassName}>{info}</span>
    </div>
  );
};

export default MeetHome;

// const ParticipantGrid = ({ participants }: any) => {
//   // Layout state (normal, screenShare, presenter, focus)
//   const [layoutMode, setLayoutMode] = useState("normal");

//   const screenSharingParticipant = participants.find((p) => p.isScreenSharing);
//   const focusedParticipant = participants.find((p) => p.isFocused);
//   const otherParticipants = participants.filter(
//     (p) => !p.isScreenSharing && !p.isFocused,
//   );

//   const renderParticipants = () => {
//     switch (layoutMode) {
//       case "screenShare":
//         return (
//           <>
//             <div
//               key={screenSharingParticipant.id}
//               className={classNames(
//                 "meetupGridContainer__participantContainer",
//                 "meetupGridContainer__participantContainer--screenSharing",
//               )}
//             >
//               <div className="meetupGridContainer__participant">
//                 {/* Screen sharing participant video */}
//               </div>
//               <div className="meetupGridContainer__infoBar">
//                 <span className="meetupGridContainer__infoBar__userName">
//                   {screenSharingParticipant.name} (Screen Sharing)
//                 </span>
//               </div>
//             </div>
//             <div className="meetupGridContainer__participantContainer--inColumn">
//               {otherParticipants.map((participant) => (
//                 <div
//                   key={participant.id}
//                   className="meetupGridContainer__participantContainer"
//                 >
//                   <div className="meetupGridContainer__participant">
//                     {/* Other participants */}
//                   </div>
//                   <div className="meetupGridContainer__infoBar">
//                     <span className="meetupGridContainer__infoBar__userName">
//                       {participant.name}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         );

//       case "focus":
//         return (
//           <>
//             <div
//               key={focusedParticipant.id}
//               className={classNames(
//                 "meetupGridContainer__participantContainer",
//                 "meetupGridContainer__participantContainer--focus",
//               )}
//             >
//               <div className="meetupGridContainer__participant">
//                 {/* Focused participant video */}
//               </div>
//               <div className="meetupGridContainer__infoBar">
//                 <span className="meetupGridContainer__infoBar__userName">
//                   {focusedParticipant.name}
//                 </span>
//               </div>
//             </div>
//             {otherParticipants.map((participant) => (
//               <div
//                 key={participant.id}
//                 className="meetupGridContainer__participantContainer"
//               >
//                 <div className="meetupGridContainer__participant">
//                   {/* Other participants */}
//                 </div>
//                 <div className="meetupGridContainer__infoBar">
//                   <span className="meetupGridContainer__infoBar__userName">
//                     {participant.name}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </>
//         );

//       case "presenter":
//         return (
//           <div
//             key={screenSharingParticipant.id}
//             className="meetupGridContainer__participantContainer meetupGridContainer__participantContainer--screenSharing"
//           >
//             <div className="meetupGridContainer__participant">
//               {/* Presenter full-screen */}
//             </div>
//             <div className="meetupGridContainer__infoBar">
//               <span className="meetupGridContainer__infoBar__userName">
//                 {screenSharingParticipant.name} (Presenter)
//               </span>
//             </div>
//           </div>
//         );

//       default: // normal layout
//         return (
//           <>
//             {participants.map((participant) => (
//               <div
//                 key={participant.id}
//                 className="meetupGridContainer__participantContainer"
//               >
//                 <div className="meetupGridContainer__participant">
//                   {/* Participant video */}
//                 </div>
//                 <div className="meetupGridContainer__infoBar">
//                   <span className="meetupGridContainer__infoBar__userName">
//                     {participant.name}
//                   </span>
//                 </div>
//               </div>
//             ))}
//           </>
//         );
//     }
//   };

//   return (
//     <div
//       className={classNames(
//         "meetupGridContainer",
//         `meetupGridContainer--${layoutMode}`,
//       )}
//     >
//       {renderParticipants()}
//       <button onClick={() => setLayoutMode("normal")}>Normal View</button>
//       <button onClick={() => setLayoutMode("screenShare")}>
//         Screen Share View
//       </button>
//       <button onClick={() => setLayoutMode("focus")}>Focus View</button>
//       <button onClick={() => setLayoutMode("presenter")}>Presenter View</button>
//     </div>
//   );
// };

// const itemDimension = React.useMemo(() => {
//   let dimension = {
//     maxWidth: "calc(100% - 1rem)",
//     maxHeight: "calc(100% - 2rem)",
//   };
//   console.log(itemDimension);

//   switch (totalParticipants) {
//     case 1:
//       dimension = { ...dimension };
//       break;
//     case 2:
//       dimension = { ...dimension, maxWidth: "calc(50% - 1rem)" };
//       break;
//     case 3:
//       dimension = {
//         maxHeight: "calc(50% - 2rem)",
//         maxWidth: "calc(50% - 1rem)",
//       };
//       break;
//     case 4:
//       dimension = {
//         maxHeight: "calc(50% - 2rem)",
//         maxWidth: "calc(50% - 1rem)",
//       };
//       break;

//     default:
//       dimension = {
//         maxHeight: "calc(50% - 2rem)",
//         maxWidth: "calc(50% - 1rem)",
//       };
//       break;
//   }
//   return dimension;
// }, [totalParticipants]);
