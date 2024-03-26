"use client";
import { Amplify } from "aws-amplify";
import { signIn, fetchUserAttributes, fetchAuthSession } from "aws-amplify/auth";

import { useParams, usePathname, useRouter } from "next/navigation";
import React, { Dispatch, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import routes, { PUBLIC_ROUTES } from "routes";
import AmplifyConfig from "library/amplify";
import notification from "@atomic/atoms/Notification.component";
import Loader from "@atomic/atoms/Loader/Loader.component";
import { toastError } from "utils/toast";
import getCognitoKey from "utils/getCognitoKey";
import { RoleType } from "@type/graphql";

type TProvider = "Amazon" | "Google" | "Facebook" | "Apple" | "Cognito";

Amplify.configure(AmplifyConfig);

type TUser = {
  id: string;
  token: any;
  name: string;
  email: string;
  image: string;
  role: RoleType;
  existInTenant: boolean;
  loggedIn: boolean;
};

const DEFAULT_USER: TUser = {
  id: "",
  token: process.env.NEXT_PUBLIC_TOKEN,
  name: "",
  email: "",
  image: "",
  role: RoleType.Member,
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
  fetchSession: (forceRefresh?: boolean) => Promise<typeof DEFAULT_USER>;
  setUser: Dispatch<React.SetStateAction<TUser>>;
}

// INITIALIZE 1: CREATE AUTH CONTEXT
const AuthContext = createContext<IAuthContext>({
  user: DEFAULT_USER,
  signIn: () => {},
  oAuthSignIn: () => {},
  signOut: () => {},
  setUser: () => {},
  fetchSession: async () => await DEFAULT_USER,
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

  const fetchSession = useCallback(
    async (forceRefresh = true) => {
      const { tokens } = await fetchAuthSession({ forceRefresh });
      const session = tokens?.idToken;
      if (!session) return DEFAULT_USER;

      const attributes = session?.payload;
      const profiles = JSON.parse(attributes["custom:userInfo"] as string);
      const profile = profiles[tenant] as Profile;

      // It means the user exists in this platform
      return {
        id: profile?.userId!,
        token: session.toString() || process.env.NEXT_PUBLIC_TOKEN!,
        name: profile?.displayName!,
        email: attributes?.email as string,
        image: profile?.image!,
        role: profile?.role,
        existInTenant: Boolean(profile),
        loggedIn: true,
      } as TUser;
    },
    [tenant],
  );

  const authenticationHandler = useCallback(async () => {
    try {
      const user = await fetchSession();
      console.log(user);

      setUser(user);
    } catch (err) {
      // if (pathname !== `/${tenant}`) router.push(`/${tenant}/${routes.auth.login}`);
      setUser(DEFAULT_USER);
    }
    setLoading(false);
  }, [fetchSession]);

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
        fetchSession,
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
