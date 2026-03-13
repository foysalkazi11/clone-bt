"use client";
import React, { useEffect, use, useState } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "../layout.module.scss";
import Link from "next/link";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useLazyQuery, useMutation } from "@apollo/client";
import { CHECK_USER_EXISTENCE, CREATE_USER } from "@graphql/user.graphql";
import { StatusType } from "@type/graphql";
import { toastError } from "library/toast";
import {
  signUp,
  resendSignUpCode,
  SignInWithRedirectInput,
  signInWithRedirect,
} from "aws-amplify/auth";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { getTenantImage } from "configs/images";
import { useTenant } from "context/Tenant.context";
import SignupForm from "@atomic/ui/auth/singupForm/SignupForm";
import { useSignup } from "hooks/api/auth/useSignup";

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TSignup = z.infer<typeof signUpSchema>;
const signUpDefault: TSignup = {
  email: "",
  password: "",
};

interface SignupPageProps extends AppPageProps {
  params?: Promise<any>;
  searchParams?: Promise<any>;
}

const SignupPage = (props: SignupPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE) as Params;
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE) as Record<string, string | string[] | undefined>;
  const tenant = params.tenant;
  const { slug, description } = useTenant();

  const { redirectUrl = "", signupEmail = "" } = searchParams;
  const router = useRouter();

  // redirect verification page
  const redirectVerification = (email: string) => {
    let verificationRoute = `/${tenant}/signup/verification?email=${email}`;
    if (redirectUrl) {
      verificationRoute = `/${tenant}/signup/verification?verifyEmail=${email}&redirectUrl=${redirectUrl}`;
    }
    router.push(verificationRoute);
  };
  const { handleSignup, loading } = useSignup({ redirectVerification });

  const oAuthLogin = (provider: SignInWithRedirectInput["provider"]) => {
    sessionStorage.setItem("oauth_tenant", params.tenant);
    signInWithRedirect({
      provider,
    });
  };
  // redirect verification page
  const redirectLoginPage = React.useMemo(() => {
    let loginPage = `/${tenant}/login`;
    if (signupEmail) {
      loginPage = `/${tenant}/login?loginEmail=${signupEmail}`;
    }
    if (redirectUrl) {
      loginPage = `/${tenant}/login?loginEmail=${signupEmail}&redirectUrl=${redirectUrl}`;
    }
    return loginPage;
  }, [redirectUrl, signupEmail, tenant]);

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
        <h1 className={styles.auth__title}>{"Sign Up"}</h1>
        <SignupForm
          loading={loading}
          onSubmit={handleSignup}
          buttonText="Sign Up"
        />
        <p className={styles.auth__divider}>or</p>
        <div className={styles.auth__social}>
          <IconButton variant="white" onClick={() => oAuthLogin("Google")}>
            <img
              src="/assets/images/social/google.svg"
              alt="Icons"
              height="25px"
            />
          </IconButton>
          <IconButton variant="white" onClick={() => oAuthLogin("Facebook")}>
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
          <IconButton variant="white" onClick={() => oAuthLogin("Apple")}>
            <img
              src="/assets/images/social/apple.svg"
              alt="Icons"
              height="25px"
            />
          </IconButton>
        </div>
        <p className={styles.auth__suggestion}>
          Already have an account? <Link href={redirectLoginPage}>Login</Link>
        </p>
      </main>
    </section>
  );
};

export default SignupPage;
