"use client";
import { autoSignIn, confirmSignUp } from "aws-amplify/auth";
import React, { use, useState } from "react";
import { EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "@graphql/user.graphql";

import styles from "../../layout.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastError } from "library/toast";
import useNavigation from "hooks/useNavigation";
import { useTenant } from "context/Tenant.context";
import { getTenantImage } from "configs/images";
import VerificationForm from "@atomic/ui/auth/verificationForm/VerificationForm";
import { useVerification } from "hooks/api/auth/useVerification";

const tokenSchema = z.object({
  token: z.string(),
});
type TToken = z.infer<typeof tokenSchema>;
const tokenDefault: TToken = {
  token: "",
};
//redirectUrl
const VerificationPage = (props: AppPageProps) => {
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE) as Record<string, string | string[] | undefined>;
  const { slug, description } = useTenant();
  const { redirectUrl = "" } = searchParams;
  const email = (searchParams?.email ?? searchParams?.verifyEmail) as string | undefined;

  const onSuccess = async () => {
    try {
      if (redirectUrl) {
        return window.location.replace(
          redirectUrl +
            (redirectUrl.includes("?") ? "&" : "?") +
            `email=${email}` +
            "&verification=true",
        );
        // return window.location.reload();
      }
    } catch (error: any) {
      console.error(error);
    } finally {
    }
  };

  const { loading, handleVerification } = useVerification({ onSuccess, email });

  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img
          src={getTenantImage("logo", slug, { domain: true })}
          alt="Tenant Logo"
        />
        <p>{description}</p>
      </aside>
      <main className={styles.auth__main}>
        <img className={styles.auth__logo} src="/logo.png" alt="Tenant Logo" />
        <h1 className={styles.auth__title}>Verification</h1>
        <p className={styles.auth__subtitle}>
          We&apos;ve sent a verification code to your email. Please enter it
          below.
        </p>
        <VerificationForm onSubmit={handleVerification} loading={loading} />
      </main>
    </section>
  );
};

export default VerificationPage;
