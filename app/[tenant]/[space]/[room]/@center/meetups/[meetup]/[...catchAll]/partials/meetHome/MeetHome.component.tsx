import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./MeetHome.module.scss";
import notification from "@atomic/atoms/Notification.component";
import {
  MeetupParticipantProvider,
  ParticipantView,
  ScreenShareView,
  useMeetup,
} from "@bigtopa/meetup-react";

import useNavigation from "hooks/useNavigation";
import routes from "routes";

const MeetHome = () => {
  const [join, setJoin] = useState(false);
  const { state, actions } = useMeetup();
  const { space, room, meetup } = useParams();
  const navigate = useNavigation();
  const router = useRouter();

  const isRoom = room !== "room";
  const isMeetup = meetup !== "meetup";

  const streamRoute = navigate.toSpace(
    {
      page: routes.library.meetups,
    },
    isRoom,
  );

  const handleJoinMeet = React.useCallback(async () => {
    try {
      await actions.joinMeetup((meetup as string) || "");
      setJoin(true);
    } catch (error: any) {
      notification(
        "error",
        error?.response?.data?.message || "Not able to join meeting",
      );
      router.push(streamRoute);
    }
  }, [actions, meetup, router, streamRoute]);

  const handleLeave = async () => {
    try {
      await actions.leaveMeetup();
      console.log("Meeting left successfully");
    } catch (error) {
      console.error("Error leaving meeting:", error);
    }
  };

  useEffect(() => {
    handleJoinMeet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Determine if it's a single participant view
  const isSingleParticipant = state.remoteParticipant.length === 0;

  if (!join) {
    return (
      <div className={styles.meetupContainer}>
        <Spinner variant="orange" size={50} />
      </div>
    );
  }

  return (
    <div
      className={`${styles.meetupParticipantContainer} ${
        isSingleParticipant ? styles.singleParticipant : ""
      }`}
    >
      {state.localParticipant && (
        <MeetupParticipantProvider participant={state.localParticipant}>
          <ParticipantView
            containerClassName={`${styles.meetupParticipantContainer__participantContainer}`}
            className={styles.meetupParticipantContainer__participant}
            noVideoOverlay={
              <img
                src="/placeholder/user_placeholder.webp"
                className={styles.meetupParticipantContainer__participant}
                alt="img"
              />
            }
          />

          <ScreenShareView
            className={styles.meetupParticipantContainer__participant}
          />
        </MeetupParticipantProvider>
      )}

      {state.remoteParticipant &&
        state.remoteParticipant.map((participant, index) => (
          <MeetupParticipantProvider key={index} participant={participant}>
            <ParticipantView
              containerClassName={
                styles.meetupParticipantContainer__participantContainer
              }
              className={styles.meetupParticipantContainer__participant}
              noVideoOverlay={
                <img
                  src="/placeholder/user_placeholder.webp"
                  className={styles.meetupParticipantContainer__participant}
                  alt="img"
                />
              }
            />

            <ScreenShareView
              className={styles.meetupParticipantContainer__participant}
            />
          </MeetupParticipantProvider>
        ))}
    </div>
  );
};

export default MeetHome;

// import React, { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Spinner from "@atomic/atoms/Spinner/Spinner.component";
// import styles from "./MeetHome.module.scss";
// import notification from "@atomic/atoms/Notification.component";
// import {
//   MeetupParticipantProvider,
//   ParticipantView,
//   ScreenShareView,
//   useMeetup,
// } from "@bigtopa/meetup-react";

// import useNavigation from "hooks/useNavigation";
// import routes from "routes";

// const MeetHome = () => {
//   const [join, setJoin] = useState(false);
//   const { state, actions } = useMeetup();
//   const { space, room, meetup } = useParams();
//   const navigate = useNavigation();
//   const isRoom = room !== "room";
//   const isMeetup = meetup !== "meetup";
//   const router = useRouter();

//   const streamRoute = navigate.toSpace(
//     {
//       page: routes.library.meetups,
//     },
//     isRoom,
//   );

//   const handleJoinMeet = React.useCallback(async () => {
//     try {
//       await actions.joinMeetup((meetup as string) || "");
//       setJoin(true);
//     } catch (error: any) {
//       notification(
//         "error",
//         error?.response?.data?.message || "Not able to join meeting",
//       );
//       router.push(streamRoute);
//     }
//   }, [actions, meetup, router, streamRoute]);

//   const handleLeave = async () => {
//     try {
//       await actions.leaveMeetup();
//       console.log("Meeting left successfully");
//     } catch (error) {
//       console.error("Error leaving meeting:", error);
//     }
//     // setJoin(false);
//   };

//   useEffect(() => {
//     handleJoinMeet();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   if (!join) {
//     return (
//       <div className={styles.meetupContainer}>
//         <Spinner variant="orange" size={50} />
//       </div>
//     );
//   }

//   return (
//     <div className={styles.meetupParticipantContainer}>
//       <>
//         {state?.localParticipant && (
//           <MeetupParticipantProvider participant={state.localParticipant}>
//             <ParticipantView
//               // width={600}
//               // height={400}
//               containerClassName={
//                 styles.meetupParticipantContainer__participantContainer
//               }
//               className={styles.meetupParticipantContainer__participant}
//               noVideoOverlay={
//                 <img
//                   src="/placeholder/user_placeholder.webp"
//                   className={styles.meetupParticipantContainer__participant}
//                   alt="img"
//                 />
//               }
//             />

//             <ScreenShareView
//               // width={600}
//               // height={400}
//               // className="rounded-lg shadow-md mt-4"
//               className={styles.meetupParticipantContainer__participant}
//             />
//           </MeetupParticipantProvider>
//         )}

//         {state.remoteParticipant &&
//           state.remoteParticipant.map((participant, index, array) => (
//             <MeetupParticipantProvider
//               key={index + array.length}
//               participant={participant}
//             >
//               <ParticipantView
//                 // width={600}
//                 // height={400}
//                 containerClassName={
//                   styles.meetupParticipantContainer__participantContainer
//                 }
//                 className={styles.meetupParticipantContainer__participant}
//                 noVideoOverlay={
//                   <img
//                     src="/placeholder/user_placeholder.webp"
//                     className={styles.meetupParticipantContainer__participant}
//                     alt="img"
//                   />
//                 }
//               />
//               {state.isScreenShared && (
//                 <ScreenShareView
//                   // width={600}
//                   // height={400}
//                   // className="rounded-lg shadow-md mt-4"
//                   className={styles.meetupParticipantContainer__participant}
//                 />
//               )}
//             </MeetupParticipantProvider>
//           ))}
//       </>

//       {/* <meetupReact.LeaveMeetingButton /> */}
//       {/* <meetupReact.ParticipantGallery /> */}

//       {/* <button onClick={() => actions.startScreenShare()}>
//         Start Screen Share
//       </button>
//       <button onClick={() => actions.stopScreenShare()}>
//         Stop Screen Share
//       </button> */}
//     </div>
//   );
// };

// export default MeetHome;
