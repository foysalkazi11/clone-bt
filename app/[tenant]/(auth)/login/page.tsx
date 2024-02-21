"use client";

import React, { useState } from "react";
import styles from "../layout.module.scss";
import Link from "next/link";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useAuthMethod } from "context/Auth.context";
import { useSearchParams } from "next/navigation";
import { sendUserAttributeVerificationCode, updateUserAttributes } from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { toast, Bounce } from "react-toastify";
import { toastError } from "utils/toast";
import routes from "routes";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TLogin = z.infer<typeof loginSchema>;
const loginDefault: TLogin = {
  email: "",
  password: "",
};

const LoginPage = ({ params }: { params: { tenant: string } }) => {
  const router = useRouter();
  const { signIn } = useAuthMethod();
  const searchParams = useSearchParams();

  const { register, handleSubmit } = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefault,
  });

  const [signingIn, setSigningIn] = useState(false);

  const onSuccess = async () => {
    const existingUser = searchParams.get("member") === "existing";
    if (!existingUser) return router.push(`/${params.tenant}/${routes.discovery}`);

    try {
      /** If the user already exists in the bigtopa cognito pool */
      // Send verification code
      await sendUserAttributeVerificationCode({
        userAttributeKey: "email",
      });
      // Redirect to verification page
      router.push(`/${params.tenant}/login/verification`);
    } catch (err: any) {
      toastError(err.message);
    }
  };

  const onError = () => {
    setSigningIn(false);
  };

  const onSubmit: SubmitHandler<TLogin> = async (data) => {
    setSigningIn(true);
    await signIn(data.email, data.password, onSuccess, onError);
  };

  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img src="/logo.png" alt="Tenant Logo" />
        <p>Welcome back to the Blending 101. We hope you continue to blend life into your lifestyle!</p>
      </aside>
      <main className={styles.auth__main}>
        <h1 className={styles.auth__title}>Log In</h1>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="Your email" type="email" {...register("email")} />
          <input placeholder="Password" type="password" {...register("password")} />
          <button type="submit">{signingIn ? "Logging In" : "Log In"}</button>
        </form>
        <p className={styles.auth__divider}>or</p>
        <div className={styles.auth__social}>
          <IconButton variant="white">
            <img src="/social/google.svg" alt="Icons" height="25px" />
          </IconButton>
          <IconButton variant="white">
            <img src="/social/facebook.svg" alt="Icons" height="25px" />
          </IconButton>
          <IconButton variant="white">
            <img src="/social/twitter.svg" alt="Icons" height="25px" />
          </IconButton>
          <IconButton variant="white">
            <img src="/social/apple.svg" alt="Icons" height="25px" />
          </IconButton>
        </div>
        <p className={styles.auth__suggestion}>
          Don&apos;t already have an account? <Link href={`/${params.tenant}/signup`}>Sign Up</Link>
        </p>
      </main>
    </section>
  );
};

export default LoginPage;
