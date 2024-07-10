"use client";
import React, { useMemo } from "react";
import styles from "./page.module.scss";
import { useApolloClient, useMutation } from "@apollo/client";
import {
  ACCEPT_SPACE_INVITE,
  ACCEPT_TENANT_INVITE,
} from "@graphql/tenant.graphql";
import notification from "@atomic/atoms/Notification.component";
import { useRouter } from "next/navigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useAuthMethod, useUser } from "context/Auth.context";
import { signOut } from "aws-amplify/auth";
import Loader from "@atomic/atoms/Loader/Loader.component";

interface PageProps {
  params?: any;
  searchParams?: any;
}

const TenantInvite = ({ searchParams, params }: PageProps) => {
  const [acceptTenantInvite, { loading: loadingTenantInvite }] =
    useMutation(ACCEPT_TENANT_INVITE);
  const [acceptSpaceInvite, { loading: loadingSpaceInvite }] =
    useMutation(ACCEPT_SPACE_INVITE);
  const { itk: token, email = "", spaceType = "", space = "" } = searchParams;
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
  const spaceRedirectUrl = `/${tenant}/${spaceType}/${space}/participants`;
  const tenantRedirectUrl = `/${tenant}`;

  const handleSpaceAccept = async () => {
    if (!token || !tenant)
      return notification("error", "Invalid token or tenant");
    try {
      const data = await acceptSpaceInvite({ variables: { token: token } });
      //  const encodedRedirectUrl = encodeURIComponent(redirectUrl);
      if (isUser) {
        router.push(spaceRedirectUrl);
      } else {
        router.push(
          `/${tenant}/login?loginEmail=${email}&redirectUrl=${spaceRedirectUrl}`,
        );
      }
    } catch (error: any) {
      notification("error", error?.message || "Failed to accept invite");
    }
  };

  const handleTenantAccept = async () => {
    if (!token || !tenant)
      return notification("error", "Invalid token or tenant");
    try {
      await acceptTenantInvite({ variables: { token: token } });
      if (isUser) {
        router.push(tenantRedirectUrl);
      } else {
        router.push(`/${tenant}/signup?signupEmail=${email}`);
      }
    } catch (error: any) {
      notification("error", error?.message || "Failed to accept invite");
    }
  };

  const handleSingOut = async () => {
    try {
      await authMethods.signOut();
      await client.clearStore();
      await signOut();
      // if (space) {
      //   const redirectUrl = `/${tenant}/invite?itk=${token}&spaceType=${spaceType}&space=${space}&email=${email}`;
      //   const encodedRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
      //   router.push(
      //     `/${tenant}/login?loginEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
      //   );
      // }

      // else {
      //   router.push(`/${tenant}/signup?signupEmail=${email}`);
      // }
    } catch (error) {
      notification("error", "Failed to sign out");
    }
  };

  const handleDecline = () => {
    router.push(`/${tenant}`);
  };

  const message = (text: string) => <strong>{text}</strong>;

  const acceptBtn = (
    handleAccept = () => {},
    loading = false,
    btnText = "Accept",
  ) => (
    <button
      onClick={handleAccept}
      className={styles.tenantInviteContainer__button}
    >
      {loading ? <Spinner /> : btnText}
    </button>
  );

  const declineBtn = () => (
    <button
      onClick={handleDecline}
      className={`${styles.tenantInviteContainer__button} ${styles["tenantInviteContainer__button--outline"]}`}
    >
      Decline
    </button>
  );

  const btnContainer = (
    handleAccept = () => {},
    loading = false,
    messageText = "",
    btnText = "Accept",
  ) => (
    <>
      {message(messageText)}
      <div className={styles.tenantInviteContainer__buttonContainer}>
        {acceptBtn(handleAccept, loading, btnText)}
        {declineBtn()}
      </div>
    </>
  );

  const renderLoggedInDifferentEmail = () => (
    <InviteContainer>
      {btnContainer(
        handleSingOut,
        false,
        `You are logged in with a different email. Do you want to log out?`,
        "Logout",
      )}
    </InviteContainer>
  );

  const loading = () => <Loader />;

  if (space) {
    if (!isUser) {
      loading();
    }

    if (user?.email && !isCurrentUser) {
      return renderLoggedInDifferentEmail();
    }

    return (
      <InviteContainer>
        {btnContainer(
          handleSpaceAccept,
          loadingSpaceInvite,
          `You are invited to join this "${space}" space under that "${tenant}" tenant`,
        )}
      </InviteContainer>
    );
  }

  if (!isUser) {
    loading();
  }

  if (user?.email && !isCurrentUser) {
    return renderLoggedInDifferentEmail();
  }

  return (
    <InviteContainer>
      {btnContainer(
        handleTenantAccept,
        loadingTenantInvite,
        `You are invited to join  this "${tenant}" tenant`,
      )}
    </InviteContainer>
  );
};

type InviteContainerProps = {
  children: React.ReactNode;
};

const InviteContainer = ({ children }: InviteContainerProps) => {
  return (
    <div className={styles.tenantInviteContainer}>
      <div className={styles.tenantInviteContainer__content}>
        <img
          className={styles.tenantInviteContainer__logo}
          src="/BigTopa_logo_with_name.svg"
          alt="logo"
        />
        {children}
      </div>
    </div>
  );
};

export default TenantInvite;
