import React from "react";
import styles from "./GuestSignup.module.scss";
const GuestSignupHeaderText = ({
  text = "Sign in for an enhance you meeting experience",
}: {
  text?: string;
}) => {
  return (
    <>
      <div
        className={styles.meetupLandingContainer__signInContainer__borderTop}
      ></div>
      <p className={styles.meetupLandingContainer__signInContainer__title}>
        {text}
      </p>
    </>
  );
};

export default GuestSignupHeaderText;
