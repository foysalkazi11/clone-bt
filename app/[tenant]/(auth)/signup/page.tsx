"use client";
import React, { useEffect, useState } from "react";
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

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(5),
});
type TSignup = z.infer<typeof signUpSchema>;
const signUpDefault: TSignup = {
  email: "",
  password: "",
};

interface PageProps {
  params?: any;
  searchParams?: any;
}

const SignupPage = ({ params, searchParams }: PageProps) => {
  const tenant = params.tenant;
  const { slug, description } = useTenant();
  const { register, handleSubmit, formState, setValue } = useForm<TSignup>({
    resolver: zodResolver(signUpSchema),
    defaultValues: signUpDefault,
  });
  const { signupEmail, redirectUrl = "" } = searchParams;
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE, {
    fetchPolicy: "no-cache",
  });
  // redirect verification page
  const redirectVerification = (email: string) => {
    let verificationRoute = `/${tenant}/signup/verification?email=${email}`;
    if (redirectUrl) {
      verificationRoute = `/${tenant}/signup/verification?verifyEmail=${email}&redirectUrl=${redirectUrl}`;
    }
    router.push(verificationRoute);
  };

  // if user already signed up but not verified
  const userExist = async (email: string) => {
    try {
      await resendSignUpCode({ username: email });
      redirectVerification(email);
    } catch (error: any) {
      toastError(error.message);
    }
  };

  const onSubmit: SubmitHandler<TSignup> = async (data) => {
    if (!tenant) return;
    try {
      setLoading(true);
      const result = await checkUser({
        variables: {
          input: {
            email: data.email,
            tenantId: tenant,
          },
        },
      });
      if (!result || !result.data) return;
      const existence = result.data.checkUserExistence;
      if (existence === StatusType.CurrentTenantExist) {
        throw new Error("User already exists in this tenant,please login");
      } else if (existence === StatusType.DifferentTenantExist) {
        router.push(`/${tenant}/login`);
        toastError(
          "User already exists in this platform under different tenant",
          { autoClose: 5000 },
        );
        localStorage.clear();
      } else {
        const { isSignUpComplete, nextStep } = await signUp({
          username: data.email,
          password: data.password,
          options: {
            userAttributes: {
              email: data.email,
            },
            autoSignIn: true,
          },
        });

        if (!isSignUpComplete && nextStep.signUpStep === "CONFIRM_SIGN_UP") {
          redirectVerification(data.email);
        }
      }
      // setLoading(false);
    } catch (error: any) {
      // if user already signed up but not verified
      if (error.name === "UsernameExistsException") {
        await userExist(data.email);
      } else {
        toastError(error.message);
      }
      setLoading(false);
    }
  };

  const oAuthLogin = (provider: SignInWithRedirectInput["provider"]) => {
    sessionStorage.setItem("oauth_tenant", params.tenant);
    signInWithRedirect({
      provider,
    });
  };

  useEffect(() => {
    if (signupEmail) {
      setValue("email", signupEmail);
    }
  }, [signupEmail, setValue]);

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
        <h1 className={styles.auth__title}>Sign Up</h1>
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Your email"
            type="email"
            autoComplete="off"
            {...register("email")}
          />
          <input
            placeholder="Password"
            type="password"
            autoComplete="off"
            {...register("password")}
          />
          <button type="submit">{loading ? <Spinner /> : "Sign Up"}</button>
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
          Already have an account?{" "}
          <Link href={`/${params.tenant}/login`}>Login</Link>
        </p>
      </main>
    </section>
  );
};

export default SignupPage;
