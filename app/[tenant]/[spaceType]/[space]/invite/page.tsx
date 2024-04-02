"use client";
import React from "react";
import styles from "./page.module.scss";
import { useMutation } from "@apollo/client";
import { ACCEPT_SPACE_INVITE } from "@graphql/tenant.graphql";
import notification from "@atomic/atoms/Notification.component";
import { useRouter } from "next/navigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useAuthMethod, useUser } from "context/Auth.context";

interface PageProps {
  params?: any;
  searchParams?: any;
}

const SpaceInvite = ({ searchParams, params }: PageProps) => {
  const [acceptSpaceInvite, { loading }] = useMutation(ACCEPT_SPACE_INVITE);
  const { itk: token, email = "" } = searchParams;
  const { tenant, spaceType, space } = params;
  const user = useUser();
  const authMethods = useAuthMethod();
  const isUser = user?.id;
  const isCurrentUser = user?.email === email;
  const router = useRouter();
  const redirectUrl = `/${tenant}/${spaceType}/${space}/participants`;

  const handleSpaceAccept = async () => {
    if (!token) return notification("error", "No invite token found");
    if (!tenant) return notification("error", "No tenant found");
    try {
      await acceptSpaceInvite({ variables: { token: token } });
      router.push(redirectUrl);
    } catch (error) {
      notification("error", "Failed to accept invite");
    }
  };

  if (!isUser) {
    return (
      <InviteContainer>
        <strong> {`You are not login please login by this ${email}`}</strong>
        <div className={styles.tenantInviteContainer__buttonContainer}>
          <button onClick={() => router.push(`/${tenant}/login`)} className={styles.tenantInviteContainer__button}>
            Login
          </button>
        </div>
      </InviteContainer>
    );
  }

  if (!isCurrentUser) {
    return (
      <InviteContainer>
        <strong> {`You are login by different email please login by this ${email}`}</strong>
        <div className={styles.tenantInviteContainer__buttonContainer}>
          <button onClick={authMethods?.signOut} className={styles.tenantInviteContainer__button}>
            Logout
          </button>
        </div>
      </InviteContainer>
    );
  }

  return (
    <InviteContainer>
      <strong>{`You are invited to join this "${tenant}" tenant space "${space}"`}</strong>

      <div className={styles.tenantInviteContainer__buttonContainer}>
        <button onClick={handleSpaceAccept} className={styles.tenantInviteContainer__button}>
          {loading ? <Spinner /> : "Accept"}
        </button>
        <button
          onClick={() => router.push(redirectUrl)}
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

export default SpaceInvite;
