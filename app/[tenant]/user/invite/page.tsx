"use client";
import React, { use, useMemo } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import { useApolloClient, useMutation } from "@apollo/client";
import {
  ACCEPT_SPACE_INVITE,
  ACCEPT_TENANT_INVITE,
} from "@graphql/tenant.graphql";
import { useRouter } from "next/navigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useAuthMethod, useUser } from "context/Auth.context";
import { signOut } from "aws-amplify/auth";
import Loader from "@atomic/atoms/Loader/Loader.component";
import InviteContainer, {
  useInviteUserUtilityFunction,
} from "../partials/InviteContainer.component";
import notification from "library/notification";
import { InviteType } from "@type/graphql";

interface TenantInvitePageProps extends AppPageProps {
  params?: Promise<any>;
  searchParams?: Promise<any>;
}

const TenantInvite = (props: TenantInvitePageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
  const [acceptTenantInvite, { loading: loadingTenantInvite }] =
    useMutation(ACCEPT_TENANT_INVITE);
  const [acceptSpaceInvite, { loading: loadingSpaceInvite }] =
    useMutation(ACCEPT_SPACE_INVITE);
  const {
    itk: token,
    email = "",
    space = "",
    type: inviteType = "",
    roomId = "",
  } = searchParams;
  const tenant = params?.tenant;
  const user = useUser();

  const authMethods = useAuthMethod();
  const isUser = useMemo(() => user?.id, [user?.id]);
  const isCurrentUser = useMemo(
    () => user?.email === email,
    [email, user?.email],
  );
  const router = useRouter();
  const client = useApolloClient();
  const spaceRedirectUrl = `/${tenant}/${space}/stream`;
  const roomRedirectUrl = `/${tenant}/${space}/rooms/${roomId}/stream`;
  const tenantRedirectUrl = `/${tenant}`;
  //console.log({ email: user?.email, isCurrentUser, user });
  const {
    renderLoggedInDifferentEmail,
    handleDecline,
    btnContainer,
    acceptBtn,
  } = useInviteUserUtilityFunction(email, token);
  const isSpaceInvite = useMemo(
    () => space && inviteType === InviteType.Space,
    [inviteType, space],
  );
  const isTenantInvite = useMemo(
    () => inviteType === InviteType.Tenant,
    [inviteType],
  );
  const redirectUrl = useMemo(() => {
    let url = tenantRedirectUrl;
    if (space && !roomId) {
      url = spaceRedirectUrl;
    }
    if (space && roomId) {
      url = roomRedirectUrl;
    }
    return url;
  }, [space, roomId, tenantRedirectUrl, spaceRedirectUrl, roomRedirectUrl]);

  const encodedRedirectUrl = useMemo(() => {
    return encodeURIComponent(redirectUrl);
  }, [redirectUrl]);

  const finalRedirectUrl = useMemo(() => {
    if (isSpaceInvite) {
      // let redirectUrl = `/${tenant}/user/invite?itk=${token}&email=${email}&type=${inviteType}${space ? `&space=${space}` : ""}${roomId ? `&roomId=${roomId}` : ""}`;
      // const spaceRoomRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
      return `/${tenant}/login?loginEmail=${email}&redirectUrl=${encodedRedirectUrl}`;
    } else {
      return `/${tenant}/signup?signupEmail=${email}&redirectUrl=${encodedRedirectUrl}`;
    }
  }, [email, encodedRedirectUrl, isSpaceInvite, tenant]);

  const SwitchRedirectUrl = useMemo(() => {
    let redirectUrl = `/${tenant}/user/invite?itk=${token}&email=${email}&type=${inviteType}${space ? `&space=${space}` : ""}${roomId ? `&roomId=${roomId}` : ""}`;
    const spaceRoomRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
    return `/${tenant}/login?loginEmail=${email}&redirectUrl=${spaceRoomRedirectUrl}`;
  }, [email, inviteType, roomId, space, tenant, token]);

  // for accept space invite first need to login tenant (if not already)
  const tenantLoginWithRedirectLink = () => {
    // let redirectUrl = `/${tenant}/user/invite?itk=${token}&email=${email}&type=${inviteType}${space ? `&space=${space}` : ""}${roomId ? `&roomId=${roomId}` : ""}`;
    // const encodedRedirectUrl = encodeURIComponent(url); // Encode for safe URL transmission
    router.push(finalRedirectUrl);
  };

  // accept space invite
  const handleSpaceAccept = async () => {
    if (!token || !tenant)
      return notification("error", "Invalid token or tenant");
    try {
      if (isUser) {
        const data = await acceptSpaceInvite({ variables: { token: token } });
        router.push(spaceRedirectUrl);
      } else {
        tenantLoginWithRedirectLink();
      }
    } catch (error: any) {
      notification("error", error?.message || "Failed to accept invite");
    }
  };

  // accept tenant invite
  const handleTenantAccept = async () => {
    if (!token || !tenant)
      return notification("error", "Invalid token or tenant");
    try {
      if (isUser) {
        await acceptTenantInvite({ variables: { token: token } });
        let url = tenantRedirectUrl;
        if (space && !roomId) {
          url = spaceRedirectUrl;
        }
        if (space && roomId) {
          url = roomRedirectUrl;
        }
        router.push(url);
      } else {
        // router.push(`/${tenant}/signup?signupEmail=${email}`);
        tenantLoginWithRedirectLink();
      }
    } catch (error: any) {
      notification("error", error?.message || "Failed to accept invite");
    }
  };

  // sigh out if logged in with different email address
  const handleSingOut = async () => {
    try {
      await authMethods.signOut();
      await client.clearStore();
      // await signOut();
      window.location.reload();

      // if (space) {
      //   tenantLoginWithRedirectLink();
      // } else {
      //   window.location.reload();
      // }

      // else {
      //   router.push(`/${tenant}/signup?signupEmail=${email}`);
      // }
    } catch (error) {
      notification("error", "Failed to sign out");
    }
  };

  // const handleDecline = () => {
  //   router.push(`/${tenant}`);
  // };

  const message = (text: string) => <strong>{text}</strong>;

  // const acceptBtn = (
  //   handleAccept = () => {},
  //   loading = false,
  //   btnText = "Accept",
  // ) => (
  //   <button
  //     onClick={handleAccept}
  //     className={styles.tenantInviteContainer__button}
  //   >
  //     {loading ? <Spinner /> : btnText}
  //   </button>
  // );

  const declineBtn = () => (
    <button
      onClick={handleDecline}
      className={`${styles.tenantInviteContainer__button} ${styles["tenantInviteContainer__button--outline"]}`}
    >
      Decline
    </button>
  );

  // const btnContainer = (
  //   handleAccept = () => {},
  //   loading = false,
  //   messageText = "",
  //   btnText = "Accept",
  // ) => (
  //   <>
  //     {message(messageText)}
  //     <div className={styles.tenantInviteContainer__buttonContainer}>
  //       {acceptBtn(handleAccept, loading, btnText)}
  //       {declineBtn()}
  //     </div>
  //   </>
  // );

  // const renderLoggedInDifferentEmail = () => (
  //   <InviteContainer>
  //     {btnContainer(
  //       handleSingOut,
  //       false,
  //       `You are logged in with a different email. Do you want to log out?`,
  //       "Logout",
  //     )}
  //   </InviteContainer>
  // );

  const loading = () => <Loader />;

  if (isSpaceInvite) {
    if (!isUser) {
      return (
        <InviteContainer>
          {btnContainer(
            tenantLoginWithRedirectLink,
            false,
            `You are not logged in. Do you want to log in?`,
            "Login",
          )}
        </InviteContainer>
      );
    }

    if (user?.email && !isCurrentUser) {
      return renderLoggedInDifferentEmail(
        () => {},
        <strong>
          You are signed in as:{" "}
          <span className={styles.tenantInviteContainer__content__smallText}>
            {user?.email}
          </span>{" "}
          and your invite is for{" "}
          <span className={styles.tenantInviteContainer__content__smallText}>
            {email}
          </span>
        </strong>,
        "Switch",
        "Stay",
        SwitchRedirectUrl,
      );
    }

    return (
      <InviteContainer>
        {btnContainer(
          handleSpaceAccept,
          loadingSpaceInvite,
          `You are invited to join this "${space}" space under the "${tenant}" tenant.`,
        )}
      </InviteContainer>
    );
  }

  if (!isUser) {
    return (
      <InviteContainer>
        {btnContainer(
          tenantLoginWithRedirectLink,
          false,
          `You are not logged in. Do you want to log in?`,
          "Signup",
        )}
      </InviteContainer>
    );
  }

  if (user?.email && !isCurrentUser) {
    return renderLoggedInDifferentEmail(
      () => {},
      <strong>
        You are signed in as:{" "}
        <span className={styles.tenantInviteContainer__content__smallText}>
          {user?.email}
        </span>{" "}
        and your invite is for{" "}
        <span className={styles.tenantInviteContainer__content__smallText}>
          {email}
        </span>
      </strong>,
      "Switch",
      "Stay",
      finalRedirectUrl,
    );
  }

  return (
    <InviteContainer>
      {btnContainer(
        handleTenantAccept,
        loadingTenantInvite,
        `You are invited to join this "${tenant}" tenant.`,
      )}
    </InviteContainer>
  );
};

export default TenantInvite;
