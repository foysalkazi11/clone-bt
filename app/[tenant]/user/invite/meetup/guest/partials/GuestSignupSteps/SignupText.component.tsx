import Button from "@atomic/ui/button/default/Button.component";
import React from "react";
import styles from "./GuestSignup.module.scss";
import GuestSignupHeaderText from "./GuestSignupHeaderText.component";

type SignInTextProps = {
  //   signupRedirectLink?: () => void;
  setStep: (step: string) => void;
};

const SignInText = ({ setStep }: SignInTextProps) => {
  return (
    <>
      <GuestSignupHeaderText />
      <ul
        className={
          styles.meetupLandingContainer__signInContainer__bulletPointBox
        }
      >
        <li
          className={
            styles.meetupLandingContainer__signInContainer__bulletPoint
          }
        >
          Private messaging participation
        </li>
        <li
          className={
            styles.meetupLandingContainer__signInContainer__bulletPoint
          }
        >
          Full screen sharing capabilities
        </li>
        <li
          className={
            styles.meetupLandingContainer__signInContainer__bulletPoint
          }
        >
          Download meeting transcripts
        </li>
        <li
          className={
            styles.meetupLandingContainer__signInContainer__bulletPoint
          }
        >
          Enhanced audio and video
        </li>
        <li
          className={
            styles.meetupLandingContainer__signInContainer__bulletPoint
          }
        >
          Quick sign-in
        </li>
        <li
          className={
            styles.meetupLandingContainer__signInContainer__bulletPoint
          }
        >
          Customized Profile
        </li>
      </ul>
      <div className={styles.meetupLandingContainer__signInContainer__button}>
        <Button
          variant="outlined"
          color="primary"
          onClick={() => setStep("signup")}
        >
          Sign In
        </Button>
      </div>
    </>
  );
};

export default SignInText;
