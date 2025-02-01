import { format } from "date-fns";
import React, { useEffect } from "react";
import styles from "./MeetupLanding.module.scss";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import { useMeetupContext } from "context/Meetup.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCalendar,
  faCalendarDays,
  faMagnifyingGlass,
} from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useJoinMeetup from "../hooks/useJoinMeetup";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { faCircleChevronRight } from "@fortawesome/pro-regular-svg-icons";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import Picked from "@atomic/organism/peek/Peek.component";
import PeekProvider from "@av-meetup-react/contexts/peek/peek.provider";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";
import { MeetingAccessLevel } from "@av-meetup-core/enums/meetup-access";
import notification from "library/notification";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMediaPermissionBanner } from "hooks/interface/meet/useMediaPermissionBanner";

const MeetupLanding = () => {
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");
  const { meetupId, currentMeetups } = useMeetupContext();
  const { id } = useUser();
  const router = useRouter();
  const { tenant } = useParams();
  const pathname = usePathname();
  // console.log({ meetupId: meetupId, currentMeetups: currentMeetups.meetups });
  // const currentMeetup = React.useMemo(
  //   () => currentMeetups?.findMeetup(meetupId),
  //   [meetupId, currentMeetups],
  // );
  const { currentMeetup } = currentMeetups;

  const { handleJoinMeet, loading } = useJoinMeetup();
  const { slug: tenantId } = useTenant();
  const { checkAndRequestPermissions } = useMediaPermissionBanner();
  useEffect(() => {
    checkAndRequestPermissions();
  }, [checkAndRequestPermissions]);

  // for accept space invite first need to login tenant (if not already)
  // const signupRedirectLink = () => {
  //   // const redirectUrl = `/${tenant}/user/invite/meetup/guest?meetupId=${meetupId}&itk=${token}&space=${space || params.space}&email=${email}&passcode=${passcode}`;
  //   const redirectUrl = `/${tenant}/${space || params.space}/meetups/${meetupId}/stream/guest?meetupId=${meetupId}&itk=${token}&space=${space || params.space}&email=${email}&passcode=${passcode}`;
  //   //https://dev.bigtopa.com/blending101/av-testing/meetups/6790d4c420f101dad271004d/stream
  //   const encodedRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
  //   router.push(
  //     `/${tenant}/signup?signupEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
  //   );
  // };

  const handleJoinMeetup = () => {
    if (id) {
      // if (currentMeetup?.meetingAccess?.level === MeetingAccessLevel.Private) {
      handleJoinMeet();
    } else {
      notification("error", "Please sing in to join meetup");
      router.push(
        `/${tenant}/signup?redirectUrl=${encodeURIComponent(pathname)}`,
      );
    }
  };

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-10" />
        {formattedDate}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {currentMeetup?.title}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {currentMeetup?.description}
      </p>
      <div className={styles.meetupLandingContainer__joinBtn}>
        <Button disabled={loading} onClick={handleJoinMeetup} butSize="lg">
          {loading ? (
            <Spinner variant="white" size={20} />
          ) : (
            <div className="d-flex ai-center gap-20">
              <span>Enter Meetup</span>

              <Icon icon={faCircleChevronRight} size={20} />
            </div>
          )}
        </Button>
      </div>
      {/* <MeetupButton
        className={styles.meetupLandingContainer__joinBtn}
        butText="Enter Meetup"
        onClick={handleJoinMeet}
        loading={loading}
        variant="primary"
      /> */}
      <div className={styles.meetupLandingContainer__contentContainer}>
        <div className={styles.meetupLandingContainer__previewContainer}>
          <div className="d-flex ai-center jc-center gap-10 pb-20">
            <IconButton icon={faMagnifyingGlass} variant="secondaryLight" />
            <h2 className={styles.meetupLandingContainer__previewTitle}>
              Mirror
            </h2>
          </div>
          <PreviewProvider>
            <Mirror showJoinButton={false} />
          </PreviewProvider>
        </div>
        {meetupId ? (
          <PeekProvider tenantId={tenantId}>
            <Picked meetupId={meetupId} />
          </PeekProvider>
        ) : null}
      </div>
    </div>
  );
};

export default MeetupLanding;
