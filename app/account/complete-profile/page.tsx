import React from "react";
import styles from "./page.module.scss";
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

const CompleteProfile = () => {
  return (
    <div className={styles.page}>
      <main className={styles.page__wrapper}>
        <h2 className={styles.form__title}>Complete Signup</h2>
        <form className={styles.form__main}>
          <input type="text" placeholder="First Name" className={styles.field} />
          <input type="text" placeholder="Last Name" className={styles.field} />
          <input type="text" placeholder="Set Location" className={styles.field} />
          <input type="text" placeholder="Space URL" className={styles.field} />
          <p>https://www.bigtopa.com/business_name</p>
          <button className={styles.form__button}>Submit</button>
          <label className={styles.form__checkbox}>
            <input type="checkbox" />
            Agree to terms of service
          </label>
        </form>
      </main>
    </div>
  );
};

export default CompleteProfile;
