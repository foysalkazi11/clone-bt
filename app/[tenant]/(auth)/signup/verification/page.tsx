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

const tokenSchema = z.object({
  token: z.string(),
});
type TToken = z.infer<typeof tokenSchema>;
const tokenDefault: TToken = {
  token: "",
};

const VerificationPage = ({ params }: { params: { tenant: string } }) => {
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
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
      const confirm = await confirmSignUp({
        username: email,
        confirmationCode: data.token,
      });

      // const { isSignedIn, nextStep } = await autoSignIn();

      if (confirm?.isSignUpComplete) {
        await createUser({
          variables: {
            input: {
              email: email,
              tenantId: params.tenant,
            },
          },
        });
        setLoading(false);
        router.push(navigation.toTenant("login"));
        return;
      }
      router.push(navigation.toTenant("login"));
      setLoading(false);
    } catch (error: any) {
      toastError("error confirming sign up", error.message);
      setLoading(false);
    }
  };

  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img src="/logo.png" alt="Tenant Logo" />
        <p>
          Welcome back to the Blending 101. We hope you continue to blend lif
          into your lifestyle!
        </p>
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
