"use client";
import { Amplify } from "aws-amplify";
import { signIn, fetchUserAttributes } from "aws-amplify/auth";

import { useParams, usePathname, useRouter } from "next/navigation";
import React, { Dispatch, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import routes, { PUBLIC_ROUTES } from "routes";
import AmplifyConfig from "library/amplify";
import notification from "@atomic/atoms/Notification.component";
import Loader from "@atomic/atoms/Loader/Loader.component";
import { toastError } from "utils/toast";
import getCognitoKey from "utils/getCognitoKey";

type TProvider = "Amazon" | "Google" | "Facebook" | "Apple" | "Cognito";

Amplify.configure(AmplifyConfig);

type TUser = {
  id: string;
  token: any;
  name: string;
  email: string;
  image: string;
  role: {
    [key: string]: "ADMIN" | "USER";
  };
  existInTenant: boolean;
  loggedIn: boolean;
};

const DEFAULT_USER: TUser = {
  id: "",
  token: process.env.NEXT_PUBLIC_TOKEN,
  name: "",
  email: "",
  image: "",
  role: {},
  existInTenant: false,
  loggedIn: false,
};

interface IAuthContext {
  user: typeof DEFAULT_USER;
  signIn: (
    email: string,
    password: string,
    onSuccess?: ((user: TUser) => void) | null,
    onError?: ((error: TUser) => void) | null,
  ) => void;
  oAuthSignIn: (provider: TProvider, onSuccess?: (user: TUser) => void, onError?: (error: TUser) => void) => void;
  signOut: () => void;
  setUser: Dispatch<React.SetStateAction<TUser>>;
}

// INITIALIZE 1: CREATE AUTH CONTEXT
const AuthContext = createContext<IAuthContext>({
  user: DEFAULT_USER,
  signIn: () => {},
  oAuthSignIn: () => {},
  signOut: () => {},
  setUser: () => {},
});

interface AuthProviderProps {
  // tenant: string;
  children: React.ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = (props) => {
  const { children } = props;

  const router = useRouter();
  const pathname = usePathname();
  const { tenant } = useParams<{ tenant: string }>();

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(DEFAULT_USER);

  const isPublicRoute = useMemo(() => {
    const tenantUrl = `/${tenant}`;
    const url = pathname.replace(tenantUrl, "");
    return PUBLIC_ROUTES.includes(url);
  }, [pathname, tenant]);

  const authenticationHandler = useCallback(async () => {
    try {
      const attributes = await fetchUserAttributes();
      const profiles = JSON.parse(attributes["custom:userInfo"]!);
      const profile = profiles[tenant];

      console.log(profile);

      // It means the user exists in this platform
      setUser({
        id: profile?.userId!,
        token: getCognitoKey("idToken") || process.env.NEXT_PUBLIC_TOKEN,
        name: profile?.displayName!,
        email: attributes?.email!,
        image: profile?.image!,
        role: profile?.role,
        existInTenant: Boolean(profile),
        loggedIn: true,
      });
    } catch (err) {
      // if (pathname !== `/${tenant}`) router.push(`/${tenant}/${routes.auth.login}`);
      setUser(DEFAULT_USER);
    }
    setLoading(false);
  }, [tenant]);

  useEffect(() => {
    // Skipping auth checking if the URL is public
    // if (isPublicRoute) {
    //   // We should redirect to home page if the user is signed in still he visited the login page
    //   return setLoading(false);
    // }
    authenticationHandler();
  }, [authenticationHandler, isPublicRoute, pathname]);

  const handleSignIn = async (
    email: string,
    password: string,
    onSuccess?: ((user: TUser) => void) | null,
    onError?: ((error: TUser) => void) | null,
  ) => {
    try {
      await signIn({ username: email, password });
      await authenticationHandler();

      if (onSuccess) await onSuccess(user);
    } catch (error: any) {
      notification("error", error?.message);
      if (onError) onError(error);
    }
  };

  const oAuthSignIn = async (
    provider: TProvider,
    onSuccess?: ((user: TUser) => void) | null,
    onError?: ((error: TUser) => void) | null,
  ) => {};

  const signOut = async () => {
    setUser(DEFAULT_USER);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn: handleSignIn,
        oAuthSignIn,
        signOut,
        setUser,
      }}
    >
      {loading ? <Loader /> : children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useUser = () => {
  const { user } = useContext(AuthContext);
  return user;
};

export const useAuthMethod = () => {
  const { user, ...methods } = useContext(AuthContext);
  return methods;
};
