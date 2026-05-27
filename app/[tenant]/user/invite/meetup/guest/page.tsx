"use client";
import { format } from "date-fns";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCalendarDays,
  faCircleChevronRight,
} from "@fortawesome/pro-regular-svg-icons";
import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_A_MEETUP_INFO_GLOBAL,
  UPDATE_FIRSTNAME_AND_LASTNAME_OF_MEET_GUEST,
} from "@graphql/meetup.graphql";
import { useUser } from "context/Auth.context";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { MeetingJoinStatusEnum } from "@type/graphql";
import { faBadgeCheck } from "@fortawesome/pro-solid-svg-icons";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

import notification from "library/notification";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import Mirror from "@atomic/organism/mirror/Mirror.component";
import PreviewProvider from "@av-meetup-react/contexts/preview/preview.provider";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMeetupContext } from "context/Meetup.context";
import { useInviteUserUtilityFunction } from "app/[tenant]/user/partials/InviteContainer.component";
import useUpdateUserProfile from "hooks/api/useUpdateUserProfile";
import UpdateProfile from "./partials/UpdateProfile/UpdateProfile.component";
import { MeetingAccessLevel } from "@av-meetup-core/enums/meetup-access";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import useJoinMeetup from "app/[tenant]/[space]/[room]/@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";
import SignInText from "./partials/GuestSignupSteps/SignupText.component";
import GuestSignupForm from "./partials/GuestSignupSteps/GuestSignupForm.component";
import GuestEmailVerification from "./partials/GuestSignupSteps/GuestEmailVerification.component";
import GuestSignupConfirmation from "./partials/GuestSignupSteps/GuestSignupConfirmation.component";

const meetupEmailAccessSchema = z.object({
  firstName: z.string().trim().min(1, { message: "First name required" }),
  lastName: z.string().trim().min(1, { message: "Last name required" }),
  // image: z.any(),
  // location: z.string().nullable(),
  // description: z.string().nullable(),
  // timeZone: z.string().nullable(),
});
export type TMeetupEmailAccess = z.infer<typeof meetupEmailAccessSchema>;
const defaultMeetupEmailAccessData: TMeetupEmailAccess = {
  firstName: "",
  lastName: "",
  // image: "",
  // location: "",
  // description: "",
  // timeZone: "",
};

const MeetupEmailAccessLanding = () => {
  const { tenant, space: routeSpace } = useParams() as {
    tenant: string;
    space?: string;
  };
  const searchParams = useSearchParams();
  const today = new Date();
  const formattedDate = format(today, "MMM d, yyyy");

  const {
    itk: token = "",
    email = "",
    meetupId = "",
    space = "",
    roomId = "",
    passcode = "",
  } = Object.fromEntries(searchParams.entries()) as {
    itk?: string;
    email?: string;
    meetupId?: string;
    space?: string;
    roomId?: string;
    passcode?: string;
  };
  const user = useUser();
  const isUser = useMemo(() => user?.id, [user?.id]);
  const router = useRouter();
  const { updateUserMeetupStatus } = useMeetupContext();
  const {
    renderLoggedInDifferentEmail,
    // handleDecline,
    // btnContainer,
    // acceptBtn,
  } = useInviteUserUtilityFunction(email, token);
  const [loading, setLoading] = useState(false);
  const { currentMeetups, isMeetup } = useMeetupContext();
  const { currentMeetup } = currentMeetups;

  const isCurrentUser = useMemo(
    () => user?.email === email,
    [email, user?.email],
  );

  const { data } = useQuery(GET_A_MEETUP_INFO_GLOBAL, {
    variables: {
      input: { meetId: meetupId, email, joinStatus: MeetingJoinStatusEnum.Yes },
    },
    skip: !meetupId || !email,
    fetchPolicy: "cache-and-network",
  });
  const [guestUserInfoUpdate] = useMutation(
    UPDATE_FIRSTNAME_AND_LASTNAME_OF_MEET_GUEST,
  );

  const scheduleMeetingTime = data?.getAMeetInfoGlobal?.scheduleMessageSetting;
  const { time, duration } = formatEventTime(
    scheduleMeetingTime?.date || "",
    "",
    parseInt(scheduleMeetingTime?.duration || "0"),
    scheduleMeetingTime?.durationUnit || "MINUTES",
  );

  const { handleUpdateUserProfile } = useUpdateUserProfile();

  const methods = useForm({
    defaultValues: defaultMeetupEmailAccessData,
    resolver: zodResolver(meetupEmailAccessSchema),
  });

  const {
    handleJoinMeet: handleJoinMeetup,
    loading: meetupJoinLoading,
    handleJoinMeetForGuest,
  } = useJoinMeetup(meetupId);

  // for accept space invite first need to login tenant (if not already)
  const signupRedirectLink = () => {
    const redirectUrl = `/${tenant}/user/invite/meetup/guest?meetupId=${meetupId}&space=${space || routeSpace}&email=${email}&passcode=${passcode}`;
    const encodedRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
    router.push(
      `/${tenant}/signup?signupEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
    );
  };

  //https://dev.bigtopa.com/blending/home/meetups/675f952ee81dd966d2b0c05f/stream

  const handleScheduleMeetingSetup = React.useCallback(
    async (value: { isPreviewed: boolean; isJoined: boolean }) => {
      updateUserMeetupStatus(value);
      // let meetupLink = window.location.origin;

      try {
        let meetupLink = "";

        if (!space || space === "home") {
          meetupLink = `/${tenant}/home/meetups/${meetupId}/stream?email=${email}&passcode=${passcode}`;
        }
        if (space && !roomId) {
          meetupLink = `/${tenant}/${space}/meetups/${meetupId}/stream?email=${email}&passcode=${passcode}`;
        }
        if (space && roomId) {
          meetupLink = `/${tenant}/${space}/rooms/${roomId}/meetups/${meetupId}/stream?email=${email}&passcode=${passcode}`;
        }

        router.push(meetupLink);
      } catch (error) {}
    },
    [
      email,
      meetupId,
      passcode,
      roomId,
      router,
      space,
      tenant,
      updateUserMeetupStatus,
    ],
  );

  const onSubmit = async (data: TMeetupEmailAccess) => {
    if (!meetupId) return notification("error", "Meetup not found");
    if (!email) return notification("error", "Invite email not found");
    if (currentMeetup?.meetingAccess?.level === MeetingAccessLevel.Private)
      return notification("error", "Please sing in to join a private meetup");

    try {
      if (user?.id) {
        setLoading(true);
        await handleUpdateUserProfile({
          editId: user?.id,
          spaceId: space as string,
          editableObject: {
            firstName: data.firstName,
            lastName: data.lastName,
          },
        });
        if (passcode) {
          // arrived via invite link — must use passcode path even as a registered user
          await handleJoinMeetForGuest();
        } else {
          await handleJoinMeetup();
        }
      } else {
        await guestUserInfoUpdate({
          variables: {
            input: {
              meetId: meetupId,
              email: email,
              firstName: data.firstName,
              lastName: data.lastName,
            },
          },
        });
        await handleJoinMeetForGuest();
      }
      setLoading(false);
      handleScheduleMeetingSetup({ isPreviewed: true, isJoined: true });
    } catch (error: any) {
      setLoading(false);
      console.log(error);
      notification("error", error?.message || "Not able to join Meetup");
    }
  };

  React.useEffect(() => {
    //console.log("not call getMeetupById", currentMeetup, isMeetup, meetupId);
    if (!currentMeetup && meetupId) {
      //console.log("call getMeetupById");
      currentMeetups?.getMeetupById(meetupId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const meetupInviteInfo = data?.getAMeetInfoGlobal;
  const meetupInviteMemberInfo =
    data?.getAMeetInfoGlobal.scheduleMeetMembers?.[0];
  // if (isCurrentUser) {
  //   return handleScheduleMeetingSetup({ isPreviewed: false, isJoined: false });
  // }
  if (user?.email && !isCurrentUser) {
    return renderLoggedInDifferentEmail(
      () => window.location.reload(),
      <strong>
        You are signed in as:{" "}
        <span className={"font-semibold text-[var(--foreground-dark)]"}>
          {user?.email}
        </span>{" "}
        and your invite is for{" "}
        <span className={"font-semibold text-[var(--foreground-dark)]"}>
          {email}
        </span>
      </strong>,
    );
  }

  return (
    <div className={styles.meetupLandingContainer}>
      <span className={styles.meetupLandingContainer__todayDate}>
        <Icon color="primary" icon={faCalendarDays} className="mr-2" />
        {formattedDate} {duration ? duration : ""}
      </span>
      <h1 className={styles.meetupLandingContainer__title}>
        {meetupInviteInfo?.name || "Meeting Name"}
      </h1>
      <p className={styles.meetupLandingContainer__description}>
        {meetupInviteInfo?.description || "Meeting Description"}
      </p>

      <div className={styles.meetupLandingContainer__contentContainer}>
        <div className={styles.meetupLandingContainer__mirrorContainer}>
          <PreviewProvider>
            <Mirror showJoinButton={false} />
          </PreviewProvider>
        </div>
        <div className={styles.meetupLandingContainer__signInContainer}>
          <FormProvider {...methods}>
            <form
              onSubmit={methods.handleSubmit(onSubmit)}
              className="flex items-center flex-col gap-4"
            >
              <div className={styles.meetupLandingContainer__responseBox}>
                <Textfield
                  // label="First Name"
                  style={{ width: "100%", maxWidth: "12.5000rem" }}
                  name="firstName"
                  placeholder="First Name"
                />
                <Textfield
                  // label="Last Name"
                  style={{ width: "100%", maxWidth: "12.5000rem" }}
                  name="lastName"
                  placeholder="Last Name"
                />
              </div>

              {/* <Button width={} butSize="lg" type="submit">
            <div className="flex items-center gap-2">
              <span>Enter Meetup</span>

              <Icon icon={faCircleChevronRight} size={20} />
            </div>
          </Button> */}
              <MeetupButton
                style={{
                  width: "100%",
                  maxWidth: "10.0000rem",
                  height: "2.6250rem",
                }}
                butText="Enter Meetup"
                type="submit"
                variant="primaryContain"
                loading={meetupJoinLoading}
                disabled={meetupJoinLoading}
              />
            </form>
          </FormProvider>
          <SignIn signupRedirectLink={signupRedirectLink} />
          {/* {user?.id ? (
            <UpdateProfile />
          ) : (
            <SignIn signupRedirectLink={signupRedirectLink} />
          )} */}
        </div>
      </div>
    </div>
  );
};

const SignIn = ({
  signupRedirectLink,
  loading = false,
}: {
  signupRedirectLink: () => void;
  loading?: boolean;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = searchParams.get("step");

  const handleStepChange = (newStep: string) => {
    const currentParams = new URLSearchParams(searchParams.toString());
    currentParams.set("step", newStep);
    router.push(`?${currentParams.toString()}`);
  };

  // If no step param exists, show welcome page
  if (!step) {
    return <SignInText setStep={handleStepChange} />;
  }

  return (
    <>
      {step === "signup" && <GuestSignupForm setStep={handleStepChange} />}
      {step === "verify" && (
        <GuestEmailVerification setStep={handleStepChange} />
      )}
      {step === "complete" && <UpdateProfile />}
    </>
  );
};

export default MeetupEmailAccessLanding;
