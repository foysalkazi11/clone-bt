"use client";
import React from "react";
import styles from "./page.module.scss";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
// import Mirror from "./mirror/Mirror.component";
// import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import { MeetupPanel } from "../../page";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import routes from "routes";
import notification from "@atomic/atoms/Notification.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useMeetupContext } from "context/Meetup.context";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";

const menu = ["Mirror", "Peek"] as const;

const meetupDetailsSchema = z.object({
  meetupName: z.string(),
  description: z.string().nullable(),
  date: z.string().nullable(),
  time: z.string().nullable(),
  duration: z.number().nullable(),
});
type TMeetupDetails = z.infer<typeof meetupDetailsSchema>;
const defaultMeetupDetails: TMeetupDetails = {
  meetupName: "",
  description: "",
  date: "",
  time: "",
  duration: 0,
};

type MeetupMirrorProps = {
  meetupId: string;
  changePanel?: (panel: MeetupPanel) => void;
};

const MeetupMirror = ({ params }: PageProps) => {
  const { mirrorId } = params;
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Mirror");
  const { room, meetup, space } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const router = useRouter();
  const { updateUserMeetupStatus } = useMeetupContext();

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });

  const handleJoinMeet = async () => {
    if (!mirrorId) return notification("error", "No meetup found !!!");

    const streamRoute = navigate.toSpace(
      {
        page: routes.library.meetups,
        extension: [mirrorId, "stream"],
      },
      isRoom,
      isMeetup,
    );
    updateUserMeetupStatus({ isPreviewed: true, isJoined: false });
    router.push(streamRoute);
  };

  const backRoute = navigate.toSpace(
    {
      page: routes.library.meetups,
    },
    isRoom,
  );

  // try {
  //   await actions.joinMeetup("66ed99fc1d4eeafa247468d3");
  // } catch (error: any) {
  //   notification(
  //     "error",
  //     error?.response?.data?.message || "Not able to join meeting",
  //   );
  // }

  // const handleLeave = async () => {
  //   try {
  //     await actions.leaveMeetup();
  //     console.log("Meeting left successfully");
  //   } catch (error) {
  //     console.error("Error leaving meeting:", error);
  //   }
  // };

  return (
    <React.Fragment>
      {/* <MeetupHeader
        title="Meetup Mirror"
        onBack={() => changePanel("meetup")}
      /> */}
      <Actionbar onBack={() => backRoute} title="Mirror" />
      <div className={styles.meetupMirrorContainer}>
        <TabMenu
          menus={menu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
        >
          <TabContent id="Mirror" value={tabValue}>
            <PreviewProvider>
            <Mirror joinNow={handleJoinMeet} />
            </PreviewProvider>
          </TabContent>
          <TabContent id="Peek" value={tabValue}>
            <PreviewProvider>
            <Mirror joinNow={handleJoinMeet} />
            </PreviewProvider>
          </TabContent>
        </TabMenu>
      </div>
    </React.Fragment>
  );
};

export default MeetupMirror;
