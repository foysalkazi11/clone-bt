import VerificationForm from "@atomic/ui/auth/verificationForm/VerificationForm";
import { useVerification } from "hooks/api/auth/useVerification";
import React from "react";
import GuestSignupHeaderText from "./GuestSignupHeaderText.component";
import { useSearchParams } from "next/navigation";

interface GuestEmailVerificationProps {
  setStep: (step: string) => void;
}

const GuestEmailVerification = ({ setStep }: GuestEmailVerificationProps) => {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const { handleVerification, loading } = useVerification({
    onSuccess: () => {
      // setStep("complete");
      const currentParams = new URLSearchParams(searchParams.toString());
      currentParams.set("step", "complete");
      currentParams.set("verification", "true");
      const newUrl = `${window.location.pathname}?${currentParams.toString()}`;
      window.location.replace(newUrl);
      // return window.location.replace(newUrl);
    },
    email: (email as string) || "",
  });

  return (
    <div>
      <GuestSignupHeaderText text="Verify your email address " />
      <VerificationForm
        onSubmit={handleVerification}
        loading={loading}
        buttonText="Verify"
        buttonProps={{ butSize: "md" }}
        verifyBtnPosition="top"
      />
    </div>
  );
};

export default GuestEmailVerification;
