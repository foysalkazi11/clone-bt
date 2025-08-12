import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "./InviteContainer.module.scss";
import { useAuthMethod } from "context/Auth.context";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Loader from "@atomic/atoms/Loader/Loader.component";
import notification from "library/notification";
import { useApolloClient } from "@apollo/client";
import { ReactNode } from "react";
type InviteContainerProps = {
  children: React.ReactNode;
};
const InviteContainer = ({ children }: InviteContainerProps) => {
  return (
    <div className={styles.tenantInviteContainer}>
      <div className={styles.tenantInviteContainer__content}>
        <img
          className={styles.tenantInviteContainer__logo}
          src="/logo.png"
          alt="Blending Space logo"
        />
        {children}
      </div>
    </div>
  );
};

export const useInviteUserUtilityFunction = (email: string, token: string) => {
  //   const { itk: token, email = "", space = "" } = useSearchParams();
  const { tenant } = useParams();

  const router = useRouter();
  const authMethods = useAuthMethod();
  // const user = useUser();
  // const isUser = useMemo(() => user?.id, [user?.id]);
  // const isCurrentUser = useMemo(
  //   () => user?.email === email,
  //   [email, user?.email],
  // );
  const client = useApolloClient();

  // for accept space invite first need to login tenant (if not already)
  // const tenantLoginWithRedirectLink = () => {
  //   notification(
  //     "warning",
  //     `You first need to login in ${tenant} tenant to accept the invite.`,
  //   );
  //   const redirectUrl = `/${tenant}/user/invite?itk=${itk}&space=${space}&email=${email}`;
  //   const encodedRedirectUrl = encodeURIComponent(redirectUrl); // Encode for safe URL transmission
  //   router.push(
  //     `/${tenant}/login?loginEmail=${email}&redirectUrl=${encodedRedirectUrl}`,
  //   );
  // };

  // sigh out if logged in with different email address
  const handleSingOut = async (
    redirectCallBack: () => void = () => {},
    redirectUrl: string = "",
  ) => {
    if (!email)
      return notification("error", "Doesn't have sufficient credentials");
    try {
      await authMethods.signOut(redirectUrl);
      await client.clearStore();
      redirectCallBack();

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

  const renderLoggedInDifferentEmail = (
    redirectCallBack: () => void = () => {},
    messageText: string | React.ReactNode = "",
    acceptBtnText: string = "",
    declineBtnText: string = "",
    redirectUrl: string = "",
  ) => (
    <InviteContainer>
      {btnContainer(
        () => handleSingOut(redirectCallBack, redirectUrl),
        false,
        messageText ||
          `You are logged in with a different email. Do you want to log out?`,
        acceptBtnText || "Switch",
        declineBtnText || "Stay",
      )}
    </InviteContainer>
  );

  const loading = () => <Loader />;

  const handleDecline = () => {
    router.push(`/${tenant}`);
  };

  const message = (text: string | ReactNode): ReactNode =>
    typeof text === "string" ? <strong>{text}</strong> : text;

  const acceptBtn = (
    handleAccept = () => {},
    loading = false,
    btnText = "Accept",
  ) => (
    <button
      type="button"
      onClick={handleAccept}
      className={styles.tenantInviteContainer__button}
      disabled={loading}
      aria-busy={loading}
      aria-label={btnText}
    >
      {loading ? <Spinner /> : btnText}
    </button>
  );

  const declineBtn = (btnText: string = "") => (
    <button
      type="button"
      onClick={handleDecline}
      className={`${styles.tenantInviteContainer__button} ${styles["tenantInviteContainer__button--outline"]}`}
      aria-label={btnText || "Decline"}
    >
      {btnText || "Decline"}
    </button>
  );

  const btnContainer = (
    handleAccept = () => {},
    loading = false,
    messageText: string | ReactNode = "",
    acceptBtnText = "Accept",
    declineBtnText = "Decline",
  ) => (
    <>
      {message(messageText)}
      <div className={styles.tenantInviteContainer__buttonContainer}>
        {acceptBtn(handleAccept, loading, acceptBtnText)}
        {declineBtn(declineBtnText)}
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
    // isUser,
    // isCurrentUser,
    // tenantLoginWithRedirectLink,
  };
};

export default InviteContainer;
