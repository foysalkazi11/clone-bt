"use client";
import React, { useMemo } from "react";
import styles from "./page.module.scss";
import { useApolloClient, useMutation } from "@apollo/client";
import { ACCEPT_SPACE_INVITE, ACCEPT_TENANT_INVITE } from "@graphql/tenant.graphql";
import notification from "@atomic/atoms/Notification.component";
import { useRouter } from "next/navigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useAuthMethod, useUser } from "context/Auth.context";
import { signOut } from "aws-amplify/auth";
//http://localhost:3000/poily/invite?itk=NjYwYjk2ZjE2ZmVmMjliNWQzMThhYjAwXl4rXl4rNjVjZGIwOGRhYzQwYjhmMWQxODY2Yzky&email=foysalkazi11%40gmail.com
interface PageProps {
  params?: any;
  searchParams?: any;
}

type ButtonProps = (btnText: string, onClick: () => void) => void;

const TenantInvite = ({ searchParams, params }: PageProps) => {
  const [acceptTenantInvite, { loading: loadingTenantInvite }] = useMutation(ACCEPT_TENANT_INVITE);
  const [acceptSpaceInvite, { loading: loadingSpaceInvite }] = useMutation(ACCEPT_SPACE_INVITE);
  const { itk: token, email = "", spaceType = "", space = "" } = searchParams;
  const tenant = params?.tenant;
  const user = useUser();
  const authMethods = useAuthMethod();
  const isUser = useMemo(() => user?.id, [user?.id]);
  const isCurrentUser = useMemo(() => user?.email === email, [email, user?.email]);
  const router = useRouter();
  const client = useApolloClient();
  const spaceRedirectUrl = `/${tenant}/${spaceType}/${space}/participants`;

  const handleSpaceAccept = async () => {
    if (!token || !tenant) return notification("error", "Invalid token or tenant");
    try {
      await acceptSpaceInvite({ variables: { token: token } });
      router.push(spaceRedirectUrl);
    } catch (error: any) {
      notification("error", error?.message || "Failed to accept invite");
    }
  };

  const handleTenantAccept = async () => {
    if (!token || !tenant) return notification("error", "Invalid token or tenant");
    try {
      await acceptTenantInvite({ variables: { token: token } });
      router.push(`/${tenant}/signup`);
    } catch (error: any) {
      notification("error", error?.message || "Failed to accept invite");
    }
  };

  const handleSingOut = async () => {
    try {
      await authMethods.signOut();
      await client.clearStore();
      await signOut();
      if (space) {
        router.push(`/${tenant}/login`);
      }
    } catch (error) {
      notification("error", "Failed to sign out");
    }
  };

  const handleDecline = () => {
    router.push(`/${tenant}`);
  };

  const renderLoggedInDifferentEmail = () => (
    <InviteContainer>
      <strong>{`You are logged in with a different email. Do you want to log out?`}</strong>
      <div className={styles.tenantInviteContainer__buttonContainer}>
        <button onClick={handleSingOut} className={styles.tenantInviteContainer__button}>
          Logout
        </button>
        <button
          onClick={handleDecline}
          className={`${styles.tenantInviteContainer__button} ${styles["tenantInviteContainer__button--outline"]}`}
        >
          Decline
        </button>
      </div>
    </InviteContainer>
  );

  if (space) {
    if (!isUser) {
      return (
        <InviteContainer>
          <strong> {`You are not login please login by this email "${email}"`}</strong>
          <div className={styles.tenantInviteContainer__buttonContainer}>
            <button onClick={() => router.push(`/${tenant}/login`)} className={styles.tenantInviteContainer__button}>
              Login
            </button>
          </div>
        </InviteContainer>
      );
    }

    if (user?.email && !isCurrentUser) {
      return renderLoggedInDifferentEmail();
    }

    return (
      <InviteContainer>
        <strong>{`You are invited to join this "${space}" space under that "${tenant}" tenant`}</strong>

        <div className={styles.tenantInviteContainer__buttonContainer}>
          <button onClick={handleSpaceAccept} className={styles.tenantInviteContainer__button}>
            {loadingSpaceInvite ? <Spinner /> : "Accept"}
          </button>
          <button
            onClick={() => router.push(spaceRedirectUrl)}
            className={`${styles.tenantInviteContainer__button} ${styles["tenantInviteContainer__button--outline"]}`}
          >
            Decline
          </button>
        </div>
      </InviteContainer>
    );
  }

  if (user?.email && !isCurrentUser) {
    return renderLoggedInDifferentEmail();
  }

  return (
    <InviteContainer>
      <strong>{`You are invited to join  this "${tenant}" tenant`}</strong>
      <div className={styles.tenantInviteContainer__buttonContainer}>
        <button onClick={() => handleTenantAccept()} className={styles.tenantInviteContainer__button}>
          {loadingTenantInvite ? <Spinner /> : "Accept"}
        </button>
        <button
          onClick={() => router.push(`/${tenant}/signup`)}
          className={`${styles.tenantInviteContainer__button} ${styles["tenantInviteContainer__button--outline"]}`}
        >
          Decline
        </button>
      </div>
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
        <img className={styles.tenantInviteContainer__logo} src="/BigTopa_logo_with_name.svg" alt="logo" />

        {children}
      </div>
    </div>
  );
};

export default TenantInvite;
