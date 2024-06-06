"use client";

import React, { useEffect, useState } from "react";
import styles from "../layout.module.scss";
import Link from "next/link";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useSearchParams } from "next/navigation";
import {
  sendUserAttributeVerificationCode,
  signInWithRedirect,
  SignInWithRedirectInput,
} from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { toastError } from "library/toast";
import routes from "routes";
import { CHECK_USER_EXISTENCE } from "@graphql/user.graphql";
import { useLazyQuery } from "@apollo/client";
import { StatusType } from "@type/graphql";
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
interface PageProps {
  params: Params;
  searchParams?: any;
}

const LoginPage = ({ params }: PageProps) => {
  const router = useRouter();
  const { signIn } = useAuthMethod();
  const searchParams = useSearchParams();
  const existingUser = searchParams.get("member") === "existing";
  const loginEmail = searchParams.get("loginEmail");
  const redirectUrl = searchParams.get("redirectUrl");

  const { existInTenant } = useUser();

  //! Need to updated the logic
  const loggedIn = false;

  const { register, handleSubmit, setValue } = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefault,
  });

  const [signingIn, setSigningIn] = useState(false);
  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE, {
    fetchPolicy: "no-cache",
  });
  // const [mySpaceCount] = useLazyQuery(GET_MY_SPACE_COUNT);

  const onSuccess = async () => {
    /** If the user exists under this tenant */
    if (!existingUser) {
      if (redirectUrl) return router.push(redirectUrl);
      return window.location.reload();
      //  router.push(`/${params.tenant}/${routes.discovery}`);
    }

    try {
      /** If the user already exists in the bigtopa cognito pool */
      // Send verification code
      await sendUserAttributeVerificationCode({
        userAttributeKey: "email",
      });
      // Redirect to verification page
      router.push(`/${params.tenant}/login/verification`);
    } catch (err: any) {
      toastError(err.message);
    }
  };

  const onError = () => {
    setSigningIn(false);
  };

  /**
   * User doesn't exist
   * User exist but on different tenant
   * User exist on this tenant
   */
  const onSubmit: SubmitHandler<TLogin> = async (data) => {
    setSigningIn(true);

    // if (loggedIn) {
    //   if (existInTenant) {
    //     router.push(`/${params.tenant}`);
    //   } else {
    //     toastError("You dont have account in this tenant. You need to register under this tenant", {
    //       autoClose: 10000,
    //     });
    //   }
    //   setSigningIn(false);
    // } else {
    const result = await checkUser({
      variables: {
        input: {
          email: data.email,
          tenantId: params.tenant,
        },
      },
    });
    if (!result || !result.data) return;
    const existence = result.data.checkUserExistence;
    if (existence === StatusType.CurrentTenantExist || existingUser) {
      await signIn(data.email, data.password, onSuccess, onError);
    } else {
      toastError(
        "You dont have account in this tenant. You need to register in this tenant",
        {
          autoClose: 10000,
        },
      );
    }
    // }
  };

  useEffect(() => {
    if (loginEmail) {
      setValue("email", loginEmail);
    }
  }, [loginEmail, setValue]);

  const oAuthLogin = (provider: SignInWithRedirectInput["provider"]) => {
    sessionStorage.setItem("oauth_tenant", params.tenant);
    signInWithRedirect({
      provider: provider,
    });
  };
  return (
    <section className={styles.auth}>
      <aside className={styles.auth__aside}>
        <img src="/logo.png" alt="Tenant Logo" />
        <p>
          Welcome back to the Blending 101. We hope you continue to blend life
          into your lifestyle!
        </p>
      </aside>
      <main className={styles.auth__main}>
        <img className={styles.auth__logo} src="/logo.png" alt="Tenant Logo" />
        <h1 className={styles.auth__title}>Log In</h1>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Your email"
            type="email"
            {...register("email")}
            autoComplete="off"
          />
          <input
            placeholder="Password"
            type="password"
            autoComplete="off"
            {...register("password")}
          />
          <button type="submit">{signingIn ? <Spinner /> : "Log In"}</button>
        </form>
        <p className={styles.auth__divider}>or</p>
        <div className={styles.auth__social}>
          <IconButton variant="white" onClick={() => oAuthLogin("Google")}>
            <img src="/social/google.svg" alt="Icons" height="25px" />
          </IconButton>
          <IconButton variant="white" onClick={() => oAuthLogin("Facebook")}>
            <img src="/social/facebook.svg" alt="Icons" height="25px" />
          </IconButton>
          <IconButton variant="white">
            <img src="/social/twitter.svg" alt="Icons" height="25px" />
          </IconButton>
          <IconButton variant="white" onClick={() => oAuthLogin("Apple")}>
            <img src="/social/apple.svg" alt="Icons" height="25px" />
          </IconButton>
        </div>
        <p className={styles.auth__suggestion}>
          Don&apos;t already have an account?{" "}
          <Link href={`/${params.tenant}/signup`}>Sign Up</Link>
        </p>
      </main>
    </section>
  );
};

export default LoginPage;
