"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEye, faEyeSlash } from "@fortawesome/pro-light-svg-icons";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuthMethod } from "context/Auth.context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TLogin = z.infer<typeof loginSchema>;
const loginDefault: TLogin = {
  email: "",
  password: "",
};

const JoinBigtopa = () => {
  const { signIn } = useAuthMethod();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefault,
  });

  const [signingIn, setSigningIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSuccess = () => {
    window.location.replace(routes.account.dashboard);
  };

  const onSubmit = async (data: TLogin) => {
    const { email, password } = data;
    setSigningIn(true);
    try {
      await signIn(email, password, onSuccess);
      setSigningIn(false);
    } catch (error) {
      setSigningIn(false);
    } finally {
      setSigningIn(false);
    }
  };
  return (
    <div className={styles.page}>
      <h2 className={styles.page__headline}>Sign In to your BigTopa Account</h2>
      <div className={styles.page__main}>
        <div className={styles.form}>
          <h2 className={styles.form__title}>Sign In</h2>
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
          <form
            autoComplete="off"
            className={styles.form__main}
            onSubmit={handleSubmit(onSubmit)}
          >
            <label className={styles.field__label}>
              <input
                {...register("email")}
                type="text"
                placeholder="Email"
                className={styles.field}
                autoComplete="off"
                autoSave="false"
              />
              {errors?.["email"] && (
                <span className={styles.field__errorMessage}>
                  {errors["email"].message}
                </span>
              )}
            </label>
            <label className={styles.field__label}>
              <input
                {...register("password")}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={styles.field}
                autoComplete="off"
              />
              <Icon
                icon={showPassword ? faEye : faEyeSlash}
                size={20}
                onClick={() => setShowPassword((prev) => !prev)}
              />
              {errors?.["password"] && (
                <span className={styles.field__errorMessage}>
                  {errors["password"].message}
                </span>
              )}
            </label>
            <label className={styles.form__checkbox}>
              <input type="checkbox" />
              Remember me
            </label>
            <button className={styles.form__button} disabled={signingIn}>
              {signingIn ? <Spinner size={14} /> : "Sign in"}
            </button>
          </form>
        </div>
        <div className={styles.cover}>
          <img src="/logo_dark.svg" alt="logo" />
          <h2 className={styles.cover__title}>Sign Up</h2>
          <p>Start your journey under the Big Top!</p>
          <Link href="/account/register">Sign Up</Link>
        </div>
      </div>
    </div>
  );
};

export default JoinBigtopa;
