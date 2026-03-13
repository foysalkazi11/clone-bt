"use client";
import React, { useEffect, use } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
// import MeetupHeader from "../meetupHeader/MeetupHeader.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import routes from "routes";
import notification from "library/notification";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useMeetupContext } from "context/Meetup.context";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import { usePanel } from "context/Panel.context";
import { useMediaPermissionBanner } from "hooks/interface/meet/useMediaPermissionBanner";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useJoinMeetup from "app/[tenant]/[space]/[room]/@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";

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

const MeetupMirror = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
  const { chat } = params;
  const meetup = searchParams["meetup"];

  const { room, space } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const router = useRouter();
  const { updateUserMeetupStatus } = useMeetupContext();
  const { openPanel, closePanel } = usePanel();
  const { checkAndRequestPermissions } = useMediaPermissionBanner();
  useEffect(() => {
    checkAndRequestPermissions();
  }, [checkAndRequestPermissions]);

  const methods = useForm({
    defaultValues: defaultMeetupDetails,
    resolver: zodResolver(meetupDetailsSchema),
  });
  const isMd = useMediaQuery("md");

  const {
    handleJoinMeet: handleJoinMeetup,
    loading,
    handleJoinMeetForGuest,
  } = useJoinMeetup(meetup);

  const handleJoinMeet = async () => {
    if (!chat) return notification("error", "chat not found !!!");

    // const streamRoute = navigate.toSpace(
    //   {
    //     page: routes.library.participants,
    //     extension: [profile, "meet"],
    //   },
    //   isRoom,
    //   isMeetup,
    // );
    try {
      await handleJoinMeetup();
      const streamRoute = navigate.toSpace(
        {
          page: routes.library.meetups,
          extension: [meetup, "stream"],
          queryParams: { chatId: chat },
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

  useEffect(() => {
    openPanel("right");
    // return () => {
    //   closePanel("right");
    // };
  }, [closePanel, openPanel]);

  return (
    <React.Fragment>
      {/* <MeetupHeader
        title="Meetup Mirror"
        onBack={() => changePanel("meetup")}
      /> */}
      <Actionbar onCustomBack={() => router.back()} title="Mirror" />
      <div className={styles.meetupMirrorContainer}>
        <PreviewProvider>
          <Mirror joinNow={handleJoinMeet} joinNowLoading={loading} />
        </PreviewProvider>
      </div>
    </React.Fragment>
  );
};

export default MeetupMirror;
