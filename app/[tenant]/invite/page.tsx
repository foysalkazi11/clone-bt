"use client";
import React from "react";
import styles from "./page.module.scss";
import { useMutation } from "@apollo/client";
import { ACCEPT_TENANT_INVITE } from "@graphql/tenant.graphql";
import notification from "@atomic/atoms/Notification.component";
import { useRouter } from "next/navigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useAuthMethod, useUser } from "context/Auth.context";

interface PageProps {
  params?: any;
  searchParams?: any;
}

const TenantInvite = ({ searchParams, params }: PageProps) => {
  const [acceptTenantInvite, { loading }] = useMutation(ACCEPT_TENANT_INVITE);
  const { itk: token, email = "" } = searchParams;
  const tenant = params?.tenant;
  const user = useUser();
  const authMethods = useAuthMethod();
  const isCurrentUser = user?.email === email;
  const router = useRouter();

  const handleTenantAccept = async () => {
    if (!token) return notification("error", "No invite token found");
    if (!tenant) return notification("error", "No tenant found");
    try {
      await acceptTenantInvite({ variables: { token: token } });
      router.push(`/${tenant}/signup`);
    } catch (error) {
      notification("error", "Failed to accept invite");
    }
  };

  if (!isCurrentUser) {
    return (
      <InviteContainer>
        <strong> {`You are login by different email please sign in by this ${email}`}</strong>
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
      <strong>{`You are invited to join this "${tenant}" tenant`}</strong>
      <div className={styles.tenantInviteContainer__buttonContainer}>
        <button onClick={() => handleTenantAccept()} className={styles.tenantInviteContainer__button}>
          {loading ? <Spinner /> : "Accept"}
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
