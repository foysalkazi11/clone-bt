"use client";

import React, { useState } from "react";
import styles from "./page.module.scss";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { autoSignIn, confirmSignUp } from "aws-amplify/auth";
import { toastError } from "library/toast";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import OTPInput from "./partials/Otp";

const tokenSchema = z.object({
  token: z.string(),
});
type TToken = z.infer<typeof tokenSchema>;
const tokenDefault: TToken = {
  token: "",
};

const Verification = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  const { register, handleSubmit } = useForm<TToken>({
    resolver: zodResolver(tokenSchema),
    defaultValues: tokenDefault,
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (token: string) => {
    if (!email) return;
    setLoading(true);
    try {
      await confirmSignUp({
        username: email,
        confirmationCode: token,
      });
      const { isSignedIn, nextStep } = await autoSignIn();
      if (isSignedIn && nextStep.signInStep === "DONE") {
        router.push(`/account/complete-profile`);
      }
    } catch (error: any) {
      console.log({ error });
      toastError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.page__wrapper}>
        <h2 className={styles.form__title}>Verify Code</h2>
        <p>Please enter the code we just send to email</p>
        <strong>{email}</strong>
        <form className={styles.form__main}>
          <OTPInput key={6} onComplete={onSubmit} />
          <div className="mt-10">
            <p>Didn&apos;t receive code?</p>
            <button className={styles.resendbtn}>Resend Code</button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Verification;
