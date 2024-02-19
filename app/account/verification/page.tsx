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

const Verification = () => {
  return (
    <div className={styles.page}>
      <main className={styles.page__wrapper}>
        <h2 className={styles.form__title}>Verify Code</h2>
        <p>Please enter the code we just send to email</p>
        <strong>wahidhoquee@gmail.com</strong>
        <form className={styles.form__main}>
          <input type="text" placeholder="Code" className={styles.field} />
          <div>
            <p>Didn&apos;t receive code?</p>
            <button className={styles.resendbtn}>Resend Code</button>
          </div>
          <button className={styles.form__button}>Verify</button>
        </form>
      </main>
    </div>
  );
};

export default Verification;
