"use client";
import React, { useEffect } from "react";
import styles from "./page.module.scss";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import { useMeetupActions, usePreview } from "@av-meetup-react/contexts";
import { usePanel } from "context/Panel.context";
import { useMediaPermissionBanner } from "hooks/interface/meet/useMediaPermissionBanner";

type MeetupPanel = "meetup" | "schedule" | "mirror";

const preJoinMenu = ["Mirror", "Peek"] as const;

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

const MeetupMirrorPage = () => {
  const [toggler, setToggler] = React.useState(true);
  const [tabValue, setTabValue] =
    React.useState<(typeof preJoinMenu)[number]>("Mirror");
  const { room, meetup, space } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const router = useRouter();
  const { actions } = usePreview();
  const meetupActions = useMeetupActions();
  const { toggle, openPanel } = usePanel();
  const { checkAndRequestPermissions } = useMediaPermissionBanner();
  useEffect(() => {
    checkAndRequestPermissions();
  }, [checkAndRequestPermissions]);

  const handleJoinMeet = async () => {
    // await actions.joinMeeting((space as string) || "");
    const streamRoute = navigate.toSpace(
      {
        page: routes.library_meetup.stream,
      },
      isRoom,
      isMeetup,
    );
    router.push(streamRoute);
  };

  const handleCancelChanges = () => {
    try {
      meetupActions.resume();
      toggle("right");
      handleJoinMeet();
    } catch (error) {
      console.log(error);
    }
  };

  const handleApplyPreviewChange = () => {
    try {
      meetupActions.applyPreviewChanges();
      toggle("right");
      handleJoinMeet();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    openPanel("right");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <React.Fragment>
      <Actionbar title="Meetup Mirror" onCustomBack={handleCancelChanges} />

      <div className={styles.meetupMirrorContainer}>
        {isMeetup && (
          <Mirror
            showApplyChangeButton
            showJoinButton={false}
            applyChanges={handleApplyPreviewChange}
            // joinNow={handleJoinMeet}
          />
        )}

        {/* <TabMenu
          menus={preJoinMenu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
        > */}
        {/* <TabContent id="Mirror" value={tabValue}>
            <PreviewProvider>
            <Mirror joinNow={handleJoinMeet} />
            </PreviewProvider>
          </TabContent> */}
        {/* <TabContent id="Peek" value={tabValue}>
            <Mirror />
          </TabContent>
        </TabMenu> */}
      </div>
    </React.Fragment>
  );
};

const withPreviewProvider = (Component: React.ComponentType<any>) => {
  const WrappedComponent = (props: any) => (
    <PreviewProvider>
      <Component {...props} />
    </PreviewProvider>
  );

  WrappedComponent.displayName = `withPreviewProvider(${Component.displayName || Component.name || "Component"})`;

  return WrappedComponent;
};

export default withPreviewProvider(MeetupMirrorPage);
