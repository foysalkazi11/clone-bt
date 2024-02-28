"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useUser } from "context/Auth.context";
import { fetchUserAttributes } from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import { CREATE_TENANT } from "@graphql/tenant.graphql";

const tenantSchema = z.object({
  tenantName: z.string(),
  tenantId: z.string().min(5),
});
type TTenant = z.infer<typeof tenantSchema>;
const tenantDefault: TTenant = {
  tenantName: "",
  tenantId: "",
};

const CompleteProfile = () => {
  const user = useUser();
  const router = useRouter();
  console.log(user);
  const { register, handleSubmit, watch } = useForm<TTenant>({
    resolver: zodResolver(tenantSchema),
    defaultValues: tenantDefault,
  });

  const [loading, setLoading] = useState(false);

  const [createTenant] = useMutation(CREATE_TENANT);

  const onSubmit: SubmitHandler<TTenant> = async (data) => {
    setLoading(true);
    try {
      const { email } = await fetchUserAttributes();
      if (!email) return;
      await createTenant({
        variables: {
          input: {
            tenantEmail: email,
            ...data,
          },
        },
      });
      router.push(`/${data.tenantId}/home/settings/profile`);
    } catch (error) {
      console.log("error confirming sign up", error);
    }
    setLoading(false);
  };

  return (
    <div className={styles.page}>
      <main className={styles.page__wrapper}>
        <h2 className={styles.form__title}>Complete Signup</h2>
        <form className={styles.form__main} onSubmit={handleSubmit(onSubmit)}>
          <input type="text" placeholder="Tenant Name" className={styles.field} {...register("tenantName")} />
          <input type="ext" placeholder="Tenant URL" className={styles.field} {...register("tenantId")} />
          <p>https://www.bigtopa.com/{watch("tenantId")}</p>
          <button type="submit" className={styles.form__button}>
            Submit
          </button>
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
