"use client";

import React, { useState } from "react";
import styles from "../layout.module.scss";
import Link from "next/link";
import { sendUserAttributeVerificationCode } from "aws-amplify/auth";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useLazyQuery } from "@apollo/client";
import { CHECK_USER_EXISTENCE } from "@graphql/user.graphql";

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
  const { register, handleSubmit, formState } = useForm<TSignup>({
    resolver: zodResolver(signUpSchema),
    defaultValues: signUpDefault,
  });

  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE);

  console.log(formState);
  const onSubmit: SubmitHandler<TSignup> = async (data) => {
    if (!tenant) return;
    try {
      setLoading(true);
      const result = await checkUser({
        variables: {
          input: {
            email: data.email,
            tenantId: tenant,
          },
        },
      });
      if (!result.data) return;
      const isExisting = result.data.checkUserExistence.length > 0;
      if (isExisting) {
        alert("User already exists");
        localStorage.clear();
        router.push(`/${tenant}/login?member=existing`);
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
