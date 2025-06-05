import SignupForm from "@atomic/ui/auth/singupForm/SignupForm";
import { useSignup } from "hooks/api/auth/useSignup";
import React from "react";
import GuestSignupHeaderText from "./GuestSignupHeaderText.component";

interface GuestSignupFormProps {
  setStep: (step: string) => void;
}

const GuestSignupForm = ({ setStep }: GuestSignupFormProps) => {
  const { handleSignup, loading } = useSignup({
    onSuccess: () => setStep("verify"),
  });

  return (
    <div>
      <GuestSignupHeaderText text="Sign up by email and password" />
      <SignupForm
        onSubmit={handleSignup}
        loading={loading}
        buttonText="Sign Up"
        buttonProps={{ butSize: "md" }}
        signupBtnPosition="top"
      />
    </div>
  );
};

export default GuestSignupForm;
