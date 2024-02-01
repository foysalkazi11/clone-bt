"use client";

import React, { useState } from "react";
import styles from "../layout.module.scss";
import Link from "next/link";
import { signUp } from "aws-amplify/auth";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useAuthMethod } from "context/Auth.context";
import { useRouter } from "next/navigation";

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TSignup = z.infer<typeof signUpSchema>;
const signUpDefault: TSignup = {
  email: "",
  password: "",
};

const SignupPage = ({ params }: { params: { tenant: string } }) => {
  const tenant = params.tenant;
  const router = useRouter();
  const { register, handleSubmit } = useForm<TSignup>({
    resolver: zodResolver(signUpSchema),
    defaultValues: signUpDefault,
  });

  const [loading, setLoading] = useState(false);

  const onSubmit: SubmitHandler<TSignup> = async (data) => {
    if (!tenant) return;
    try {
      setLoading(true);
      const { isSignUpComplete, nextStep } = await signUp({
        username: data.email,
        password: data.password,
      });
      if (!isSignUpComplete && nextStep.signUpStep === "CONFIRM_SIGN_UP") {
        router.push(`/${tenant}/signup/verification?email=${data.email}`);
      }
    } catch (error) {
      console.log("error signing up:", error);
    }
  };

  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img src="/logo.png" alt="Tenant Logo" />
        <p>Welcome back to the Blending 101. We hope you continue to blend lif into your lifestyle!</p>
      </aside>
      <main className={styles.auth__main}>
        <h1 className={styles.auth__title}>Sign Up</h1>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="Your email" type="email" {...register("email")} />
          <input placeholder="Password" type="password" {...register("password")} />
          <button type="submit">{loading ? "Signing Up" : "Sign Up"}</button>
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
          Already have an account? <Link href={`/${params.tenant}/login`}>Login</Link>
        </p>
      </main>
    </section>
  );
};

export default SignupPage;

const singup = {
  isSignUpComplete: false,
  userId: "73cee713-8bcf-46aa-be8c-357645cebec0",
  nextStep: {
    signUpStep: "CONFIRM_SIGN_UP",
    codeDeliveryDetails: {
      deliveryMedium: "EMAIL",
      destination: "f***@i***",
      attributeName: "email",
    },
  },
};
