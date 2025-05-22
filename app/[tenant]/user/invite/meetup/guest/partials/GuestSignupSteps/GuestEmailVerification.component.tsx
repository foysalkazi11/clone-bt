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
      setStep("complete");
      // return window.location.reload();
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
      />
    </div>
  );
};

export default GuestEmailVerification;
