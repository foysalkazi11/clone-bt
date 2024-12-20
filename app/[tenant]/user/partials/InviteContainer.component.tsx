import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./InviteContainer.module.scss";
import { useAuthMethod } from "context/Auth.context";
import { useMemo } from "react";
import { useUser } from "context/Auth.context";
import router, { useRouter } from "next/router";
import { useParams, useSearchParams } from "next/navigation";
import Loader from "@atomic/atoms/Loader/Loader.component";
import notification from "@atomic/atoms/Notification.component";
import { useApolloClient } from "@apollo/client";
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

export const useInviteUserUtilityFunction = (
  meetupId: string = "",
  itk: string = "",
  email: string = "",
  space: string = "",
) => {
  //   const { itk: token, email = "", space = "" } = useSearchParams();
  const { tenant } = useParams();
  const user = useUser();
  const router = useRouter();
  const authMethods = useAuthMethod();
  //   const isUser = useMemo(() => user?.id, [user?.id]);
  //   const isCurrentUser = useMemo(
  //     () => user?.email === email,
  //     [email, user?.email],
  //   );
  const client = useApolloClient();

  // for accept space invite first need to login tenant (if not already)
  const tenantLoginWithRedirectLink = () => {
    notification(
      "warning",
      `You first need to login in ${tenant} tenant to accept the invite.`,
    );
    const redirectUrl = `/${tenant}/user/invite?itk=${itk}&space=${space}&email=${email}`;
    const encodedRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
    router.push(
      `/${tenant}/login?loginEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
    );
  };

  // sigh out if logged in with different email address
  const handleSingOut = async () => {
    try {
      await authMethods.signOut();
      await client.clearStore();
      // await signOut();

      if (space) {
        tenantLoginWithRedirectLink();
      } else {
        window.location.reload();
      }

      // else {
      //   router.push(`/${tenant}/signup?signupEmail=${email}`);
      // }
    } catch (error) {
      notification("error", "Failed to sign out");
    }
  };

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

  return {
    btnContainer,
    declineBtn,
    acceptBtn,
    message,
    handleDecline,
    loading,
    renderLoggedInDifferentEmail,
    handleSingOut,
    tenantLoginWithRedirectLink,
  };
};

export default InviteContainer;
