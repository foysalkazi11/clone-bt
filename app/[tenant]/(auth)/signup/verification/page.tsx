"use client";
import { autoSignIn, confirmSignUp } from "aws-amplify/auth";

import React, { useState } from "react";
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

const tokenSchema = z.object({
  token: z.string(),
});
type TToken = z.infer<typeof tokenSchema>;
const tokenDefault: TToken = {
  token: "",
};
//redirectUrl
const VerificationPage = ({ params, searchParams }: PageProps) => {
  const { slug, description } = useTenant();
  // const searchParams = useSearchParams();
  const { redirectUrl = "" } = searchParams;
  const email = searchParams?.email || searchParams?.verifyEmail;
  const router = useRouter();

  const { register, handleSubmit } = useForm<TToken>({
    resolver: zodResolver(tokenSchema),
    defaultValues: tokenDefault,
  });

  const [loading, setLoading] = useState(false);

  const [createUser] = useMutation(CREATE_USER);

  const onSubmit: SubmitHandler<TToken> = async (data) => {
    if (!email) return;
    setLoading(true);
    try {
      const { isSignUpComplete } = await confirmSignUp({
        username: email,
        confirmationCode: data.token.trim(),
      });
      if (!isSignUpComplete) {
        throw new Error("Could not confirm sign up");
      }
      // router.push(navigation.toTenant("login"));
      // setLoading(false);
      await createUser({
        variables: {
          input: {
            email: email,
            tenantId: params.tenant,
          },
        },
      });
      const { isSignedIn, nextStep } = await autoSignIn();
      if (isSignedIn && nextStep.signInStep === "DONE") {
        if (redirectUrl) {
          return window.location.replace(
            redirectUrl + `&email=${email}` + "&verification=true",
          );
          // return window.location.reload();
        }
        return window.location.reload();
      } else throw new Error("Could not confirm sign up");
    } catch (error: any) {
      console.error(error);
      toastError(error.message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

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
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Token"
            type="tel"
            autoComplete="off"
            {...register("token")}
          />
          <button type="submit">{loading ? <Spinner /> : "Submit"}</button>
        </form>
      </main>
    </section>
  );
};

export default VerificationPage;
