"use client";

import React, { useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { z } from "zod";
import Link from "next/link";
import { faEye, faEyeSlash } from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLazyQuery } from "@apollo/client";
import { CHECK_USER_EXISTENCE } from "@graphql/user.graphql";
import { StatusType } from "@type/graphql";
import { useRouter } from "next/navigation";
import { toastError } from "library/toast";
import { signUp } from "aws-amplify/auth";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import routes from "routes";

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TSignup = z.infer<typeof signUpSchema>;
const signUpDefault: TSignup = {
  email: "",
  password: "",
};

const RegisterBigtopa = () => {
  const router = useRouter();
  const { register, handleSubmit, formState } = useForm<TSignup>({
    resolver: zodResolver(signUpSchema),
    defaultValues: signUpDefault,
  });

  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE, {
    fetchPolicy: "no-cache",
    context: {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_TOKEN,
      },
    },
  });

  const [signingUp, setSigningUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit: SubmitHandler<TSignup> = async (data) => {
    setSigningUp(true);
    localStorage.clear();
    try {
      const result = await checkUser({
        variables: {
          input: {
            email: data.email,
          },
        },
      });
      if (!result || !result.data) return;
      const existence = result.data.checkUserExistence;

      // USER EXISTS
      if (existence !== StatusType.UserNotExist) {
        toastError("You have an existing account. Please Sign In");
        return router.push(routes.account.join);
      } else {
        // USER DOESN'T EXIST
        const { isSignUpComplete, nextStep } = await signUp({
          username: data.email,
          password: data.password,
          options: {
            userAttributes: {
              email: data.email,
            },
            autoSignIn: true,
          },
        });
        if (!isSignUpComplete && nextStep.signUpStep === "CONFIRM_SIGN_UP") {
          router.push(`/account/verification?email=${data.email}`);
        }
      }
      setSigningUp(false);
    } catch (err: any) {
      toastError(err.message);
      setSigningUp(false);
    }
  };
  return (
    <div className={styles.page}>
      <h2 className={styles.page__headline}>Create a Bigtopa Account</h2>
      <main className={styles.page__main}>
        <div className={styles.cover}>
          <img src="/logo_dark.svg" alt="logo" />
          <h2 className={styles.cover__title}>Sign In</h2>
          <p>Welcome back to the Big Top</p>
          <Link href="/account/join">Sign in</Link>
        </div>
        <div className={styles.form}>
          <h2 className={styles.form__title}>Sign Up</h2>
          <div className={styles.form__social}>
            <IconButton variant="white">
              <img
                src="/assets/images/social/google.svg"
                alt="Icons"
                height="25px"
              />
            </IconButton>
            <IconButton variant="white">
              <img
                src="/assets/images/social/facebook.svg"
                alt="Icons"
                height="25px"
              />
            </IconButton>
            {/* <IconButton variant="white">
              <img
                src="/assets/images/social/twitter.svg"
                alt="Icons"
                height="25px"
              />
            </IconButton> */}
            <IconButton variant="white">
              <img
                src="/assets/images/social/apple.svg"
                alt="Icons"
                height="25px"
              />
            </IconButton>
          </div>
          <form className={styles.form__main} onSubmit={handleSubmit(onSubmit)}>
            <label>
              <input
                type="text"
                placeholder="Email"
                className={styles.field}
                autoComplete="off"
                autoSave="false"
                {...register("email")}
              />
            </label>
            <label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={styles.field}
                autoComplete="off"
                {...register("password")}
              />
              <Icon
                icon={showPassword ? faEye : faEyeSlash}
                size={20}
                onClick={() => setShowPassword((prev) => !prev)}
              />
            </label>
            <label className={styles.form__checkbox}>
              <input type="checkbox" />
              Remember me
            </label>
            <button
              type="submit"
              className={styles.form__button}
              disabled={signingUp}
            >
              {signingUp ? <Spinner size={14} /> : "Sign Up"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default RegisterBigtopa;
