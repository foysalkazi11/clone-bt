"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useAuthMethod, useUser } from "context/Auth.context";
import { fetchAuthSession, fetchUserAttributes } from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import { CREATE_TENANT } from "@graphql/tenant.graphql";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastError } from "library/toast";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const tenantSchema = z.object({
  tenantName: z.string(),
  tenantId: z.string(),
});
type TTenant = z.infer<typeof tenantSchema>;
const tenantDefault: TTenant = {
  tenantName: "",
  tenantId: "",
};

const CompleteProfile = () => {
  const router = useRouter();
  const navigation = useNavigation();
  // const { fetchSession } = useAuthMethod();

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
      await fetchAuthSession({ forceRefresh: true });
      window.location.replace(
        navigation.toSpace({
          tenant: data.tenantId,
          spaceType: "space",
          space: "home",
          page: routes.settings.space.profile,
        }),
      );
    } catch (error: any) {
      toastError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <main className={styles.page__wrapper}>
        <h2 className={styles.form__title}>Complete Signup</h2>
        <form className={styles.form__main} onSubmit={handleSubmit(onSubmit)}>
          <input
            type="text"
            placeholder="Tenant Name"
            className={styles.field}
            {...register("tenantName")}
          />
          <input
            type="ext"
            placeholder="Tenant URL"
            className={styles.field}
            {...register("tenantId")}
          />
          <p>https://www.bigtopa.com/{watch("tenantId")}</p>
          <button
            type="submit"
            className={styles.form__button}
            disabled={loading}
          >
            {loading ? <Spinner size={25} /> : "Submit"}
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
