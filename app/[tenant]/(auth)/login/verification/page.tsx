"use client";
import { confirmUserAttribute, fetchAuthSession } from "aws-amplify/auth";

import React, { use, useState } from "react";
import styles from "../../layout.module.scss";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "@graphql/user.graphql";
import { toastError } from "library/toast";
import { useUser } from "context/Auth.context";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { getTenantImage } from "configs/images";
import { useTenant } from "context/Tenant.context";

const tokenSchema = z.object({
  token: z.string(),
});
type TToken = z.infer<typeof tokenSchema>;
const tokenDefault: TToken = {
  token: "",
};

const VerificationPage = (props: { params: Promise<{ tenant: string }> }) => {
  const { tenant } = use(props.params);
  const { slug, description } = useTenant();
  const { register, handleSubmit } = useForm<TToken>({
    resolver: zodResolver(tokenSchema),
    defaultValues: tokenDefault,
  });

  const searchParams = useSearchParams();

  const email = searchParams.get("email") as string;

  const [loading, setLoading] = useState(false);

  const [createUser] = useMutation(CREATE_USER);

  const onSubmit: SubmitHandler<TToken> = async (data) => {
    setLoading(true);
    try {
      await confirmUserAttribute({
        userAttributeKey: "email",
        confirmationCode: data.token.trim(),
      });
      await createUser({
        variables: {
          input: {
            email,
            tenantId: tenant,
          },
        },
      });
      await fetchAuthSession({ forceRefresh: true });
      window.location.replace(`/${tenant}`);
    } catch (error: any) {
      toastError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img
          src={getTenantImage("logo", slug, { domain: true })}
          alt="Tenant Logo"
        />
        <p>{description}</p>
      </aside>
      <main className={styles.auth__main}>
        <img
          className={styles.auth__logo}
          src={getTenantImage("logo", slug, { domain: true })}
          alt="Tenant Logo"
        />
        <p className={styles.auth__description}>{description}</p>
        <h1 className={styles.auth__title}>Verification</h1>
        <p className={styles.auth__subtitle}>
          You are already registered in this platform.To register into this
          tenant please provide the verification code we sent to you.
        </p>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Token"
            type="tel"
            autoComplete="off"
            {...register("token")}
          />
          <button type="submit">{loading ? <Spinner /> : "Submit"}</button>
        </form>
      </main>
    </section>
  );
};

export default VerificationPage;
