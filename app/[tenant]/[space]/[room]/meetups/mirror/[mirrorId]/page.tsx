"use client";
import React, { use, useEffect, useCallback } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { MeetupPanel } from "../../page";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import routes from "routes";
import notification from "library/notification";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useMeetupContext } from "context/Meetup.context";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import Picked from "@atomic/organism/peek/Peek.component";
import PeekProvider from "@av-meetup-react/contexts/peek/peek.provider";
import { usePanel } from "context/Panel.context";
import { useMediaPermissionBanner } from "hooks/interface/meet/useMediaPermissionBanner";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useJoinMeetup from "../../../@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";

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

const MeetupMirror = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const { mirrorId, tenant: tenantId } = params;
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Mirror");
  const { room, meetup, space } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const router = useRouter();
  const { updateUserMeetupStatus, currentMeetups } = useMeetupContext();
  const { openPanel, closePanel } = usePanel();
  const { checkAndRequestPermissions } = useMediaPermissionBanner();
  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });
  const isMd = useMediaQuery("md");

  const { currentMeetup } = currentMeetups;
  const timeStamp = React.useMemo(
    () => currentMeetup?.session?.startedAt,
    [currentMeetup?.session?.startedAt],
  );

  const { handleJoinMeet: handleJoinMeetup, loading } = useJoinMeetup(mirrorId);

  const handleJoinMeet = async () => {
    if (!mirrorId) return notification("error", "No meetup found !!!");
    try {
      await handleJoinMeetup();
      const streamRoute = navigate.toSpace(
        {
          page: routes.library.meetups,
          extension: [mirrorId, "stream"],
        },
        isRoom,
        isMeetup,
      );
      updateUserMeetupStatus({ isPreviewed: true, isJoined: true });
      router.push(streamRoute);
      if (isMd) closePanel("right");
    } catch (error) {
      console.log(error);
    }
  };

  const backRoute = navigate.toSpace(
    {
      page: routes.library.meetups,
    },
    isRoom,
  );

  useEffect(() => {
    openPanel("right");
    // return () => {
    //   closePanel("right");
    // };
  }, [closePanel, openPanel]);

  useEffect(() => {
    checkAndRequestPermissions();
  }, [checkAndRequestPermissions]);

  return (
    <React.Fragment>
      {/* <Permission
        title="Check camera and mic permissions"
        message="This website needs permission to access your microphone and camera. Please check your browser settings"
        show={true}
        onSubmit={() => {}}
        
      /> */}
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
            {!!mirrorId && (
              <PreviewProvider>
                <Mirror joinNow={handleJoinMeet} joinNowLoading={loading} />
              </PreviewProvider>
            )}
          </TabContent>

          <TabContent id="Peek" value={tabValue}>
            {mirrorId ? (
              <PeekProvider tenantId={tenantId}>
                <Picked meetupId={mirrorId} timeStamp={timeStamp} />
              </PeekProvider>
            ) : null}
          </TabContent>
        </TabMenu>
      </div>
    </React.Fragment>
  );
};

export default MeetupMirror;
