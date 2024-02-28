"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEye, faEyeSlash } from "@fortawesome/pro-light-svg-icons";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuthMethod } from "context/Auth.context";
import Link from "next/link";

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

  const { register, handleSubmit } = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefault,
  });

  const [signingIn, setSigningIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={styles.page}>
      <main className={styles.page__main}>
        <div className={styles.form}>
          <h2 className={styles.form__title}>Sign In</h2>
          <div className={styles.form__social}>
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
          <form autoComplete="off" className={styles.form__main}>
            <label>
              <input type="text" placeholder="Email" className={styles.field} autoComplete="false" autoSave="false" />
            </label>
            <label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={styles.field}
                autoComplete="false"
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
            <button className={styles.form__button}>Sign in</button>
          </form>
        </div>
        <div className={styles.cover}>
          <img src="/logo_white.svg" alt="logo" />
          <h2 className={styles.cover__title}>Sign Up</h2>
          <p>Start your journey under the Big Top!</p>
          <Link href="/account/register">Sign Up</Link>
        </div>
      </main>
    </div>
  );
};

export default JoinBigtopa;
