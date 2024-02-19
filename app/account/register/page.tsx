import React from "react";
import styles from "../account.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { z } from "zod";

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TSignup = z.infer<typeof signUpSchema>;
const signUpDefault: TSignup = {
  email: "",
  password: "",
};

const Register = () => {
  return (
    <div className={styles.page}>
      <main className={styles.page__main}>
        <div className={styles.cover}>
          <img src="/logo_white.svg" alt="logo" />
          <h2 className={styles.cover__title}>Sign In</h2>
          <p>Welcome back to the Big Top</p>
          <button>Sign In</button>
        </div>
        <div className={styles.form}>
          <h2 className={styles.form__title}>Sign Up</h2>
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
          <form className={styles.form__main}>
            <input type="text" placeholder="Email" className={styles.field} />
            <input type="password" placeholder="Password" className={styles.field} />
            <label className={styles.form__checkbox}>
              <input type="checkbox" />
              Remember me
            </label>
            <button className={styles.form__button}>Sign Up</button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Register;
