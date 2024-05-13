"use client";
import { confirmUserAttribute } from "aws-amplify/auth";

import React, { useState } from "react";
import styles from "../../layout.module.scss";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "@graphql/user.graphql";
import { toastError } from "library/toast";
import { useUser } from "context/Auth.context";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const tokenSchema = z.object({
  token: z.string(),
});
type TToken = z.infer<typeof tokenSchema>;
const tokenDefault: TToken = {
  token: "",
};

const VerificationPage = ({ params: { tenant } }: { params: { tenant: string } }) => {
  const { register, handleSubmit } = useForm<TToken>({
    resolver: zodResolver(tokenSchema),
    defaultValues: tokenDefault,
  });

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const { email } = useUser();
  const [createUser] = useMutation(CREATE_USER);

  const onSubmit: SubmitHandler<TToken> = async (data) => {
    setLoading(true);
    try {
      await confirmUserAttribute({ userAttributeKey: "email", confirmationCode: data.token });
      await createUser({
        variables: {
          input: {
            email: email,
            tenantId: tenant,
          },
        },
      });
      router.push(`/${tenant}`);
    } catch (error: any) {
      toastError(error.message);
      setLoading(false);
    }
  };

  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img src="/logo.png" alt="Tenant Logo" />
        <p>Welcome back to the Blending 101. We hope you continue to blend lif into your lifestyle!</p>
      </aside>
      <main className={styles.auth__main}>
        <img className={styles.auth__logo} src="/logo.png" alt="Tenant Logo" />
        <h1 className={styles.auth__title}>Verification</h1>
        <p className={styles.auth__subtitle}>
          We&apos;ve sent a verification code to your email. Please enter it below.
        </p>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input placeholder="Token" type="tel" autoComplete="off" {...register("token")} />
          <button type="submit">{loading ? <Spinner /> : "Submit"}</button>
        </form>
      </main>
    </section>
  );
};

export default VerificationPage;
