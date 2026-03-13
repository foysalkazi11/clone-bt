"use client";

import React, { useEffect, use, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "../layout.module.scss";
import Link from "next/link";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { useAuthMethod, useUser } from "context/Auth.context";
import { useSearchParams } from "next/navigation";
import {
  sendUserAttributeVerificationCode,
  signInWithRedirect,
  SignInWithRedirectInput,
  signOut,
} from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { toastError } from "library/toast";
import routes from "routes";
import { CHECK_USER_EXISTENCE } from "@graphql/user.graphql";
import { useLazyQuery } from "@apollo/client";
import { StatusType } from "@type/graphql";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useTenant } from "context/Tenant.context";
import { getTenantImage } from "configs/images";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TLogin = z.infer<typeof loginSchema>;
const loginDefault: TLogin = {
  email: "",
  password: "",
};
interface LoginPageProps extends AppPageProps {
  params: Promise<Params>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}

const LoginPage = (props: LoginPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const { slug, description } = useTenant();
  const { signIn } = useAuthMethod();
  const searchParams = useSearchParams();
  const loginEmail = searchParams.get("loginEmail");
  const redirectUrl = searchParams.get("redirectUrl");
  // const { signupEmail, redirectUrl = "" } = searchParams;

  const { register, handleSubmit, setValue, getValues } = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefault,
  });

  const [signingIn, setSigningIn] = useState(false);
  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE, {
    fetchPolicy: "no-cache",
  });

  const onSuccess = async () => {
    try {
      const email = getValues("email");
      const result = await checkUser({
        variables: {
          input: {
            email,
            tenantId: params.tenant,
          },
        },
      });
      const existence = result && result.data && result.data.checkUserExistence;
      if (existence === StatusType.CurrentTenantExist) {
        // if redirectUrl (used for redirect invite page after login)
        if (redirectUrl) {
          window.location.replace(redirectUrl);
        } else {
          window.location.replace(`/${params.tenant}`);
        }
      } else if (existence === StatusType.DifferentTenantExist) {
        await sendUserAttributeVerificationCode({
          userAttributeKey: "email",
        });
        window.location.replace(
          `/${params.tenant}/login/verification?email=${email}`,
        );
      } else {
        throw Error("Authentication failed");
      }
    } catch (err: any) {
      toastError(err.message);
    } finally {
      setSigningIn(false);
    }
  };

  const onError = () => {
    setSigningIn(false);
  };

  const onSubmit: SubmitHandler<TLogin> = async (data) => {
    try {
      setSigningIn(true);
      await signOut();
      await signIn(data.email, data.password, onSuccess, onError);
    } catch (error: any) {
      console.log("sing in error", error);
      toastError(error.message, {
        autoClose: 10000,
      });
    } finally {
      setSigningIn(false);
    }
  };

  const addQueryParam = (url: string, key: string, value: string) => {
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}${key}=${value}`;
  };

  const signUpRedirect = React.useMemo(() => {
    let redirectLink = `/${params.tenant}/signup`;
    if (redirectUrl) {
      redirectLink = addQueryParam(
        redirectLink,
        "redirectUrl",
        encodeURIComponent(redirectUrl),
      );
    }
    if (loginEmail) {
      redirectLink = addQueryParam(redirectLink, "signupEmail", loginEmail);
    }
    return redirectLink;
  }, [loginEmail, params.tenant, redirectUrl]);

  useEffect(() => {
    if (loginEmail) {
      setValue("email", loginEmail);
    }
  }, [loginEmail, setValue]);

  const oAuthLogin = (provider: SignInWithRedirectInput["provider"]) => {
    sessionStorage.setItem("oauth_tenant", params.tenant);
    signInWithRedirect({
      provider,
    });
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
          <button disabled={signingIn} type="submit">
            {signingIn ? <Spinner /> : "Log In"}
          </button>
        </form>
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
          Don&apos;t already have an account?{" "}
          <Link href={signUpRedirect}>Sign Up</Link>
        </p>
      </main>
    </section>
  );
};

export default LoginPage;
