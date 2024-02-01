"use client";
import { Amplify } from "aws-amplify";
import { signIn, getCurrentUser, fetchUserAttributes } from "aws-amplify/auth";

import { useParams, usePathname, useRouter } from "next/navigation";
import React, { Dispatch, Fragment, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import routes, { PUBLIC_ROUTES } from "routes";
import AmplifyConfig from "library/amplify";
import notification from "@atomic/atoms/Notification.component";
import Loader from "@atomic/atoms/Loader/Loader.component";
import useAuth from "hooks/api/useAuth";

type TProvider = "Amazon" | "Google" | "Facebook" | "Apple" | "Cognito";
Amplify.configure(AmplifyConfig);

type DEFAULT_USER_TYPE = {
  id: string;
  name: string;
  email: string;
  image: string;
  role: {
    [key: string]: "ADMIN" | "USER";
  };
  loggedIn: boolean;
};

const DEFAULT_USER: DEFAULT_USER_TYPE = {
  id: "",
  name: "",
  email: "",
  image: "https://avatars.githubusercontent.com/u/49331249?v=4",
  role: {},
  loggedIn: false,
};

const DEFAULT_LOGIN_STATE = { isChecking: true, isLogin: false };

interface IAuthContext {
  user: typeof DEFAULT_USER;
  session: any;
  signIn: (email: string, password: string, onSuccess?: (user: any) => void, onError?: (error: any) => void) => void;
  oAuthSignIn: (provider: TProvider) => void;
  signOut: () => void;
  setUser: Dispatch<React.SetStateAction<DEFAULT_USER_TYPE>>;
}

// INITIALIZE 1: CREATE AUTH CONTEXT
const AuthContext = createContext<IAuthContext>({
  user: DEFAULT_USER,
  session: null,
  signIn: () => {},
  oAuthSignIn: () => {},
  signOut: () => {},
  setUser: () => {},
});

interface AuthProviderProps {
  // tenant: string;
  children: React.ReactNode;
}

// NEED TO REMOVE ALL THE ANY OPERATORS
const AuthProvider: React.FC<AuthProviderProps> = (props) => {
  const { children } = props;

  const router = useRouter();
  const pathname = usePathname();
  const params = useParams<{ tenant: string }>();
  const tenant = params.tenant;

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(DEFAULT_USER);
  const [session, setSession] = useState<any>(null);

  const isPublicRoute = useMemo(() => {
    const tenantUrl = `/${tenant}`;
    const url = pathname.replace(tenantUrl, "");
    return PUBLIC_ROUTES.includes(url) || pathname === tenantUrl;
  }, [pathname, tenant]);

  const sessionHandler = useCallback(
    async (session) => {
      if (!session) return;

      setSession(session);
      setLoading(false);
      setUser({
        id: session.attributes["custom:_id"],
        name: session.attributes.name,
        email: session.attributes?.email,
        image: "",
        role: JSON.parse(session.attributes["custom:userRole"]),
        loggedIn: true,
      });

      // Redirect should happen only for login page
      if (pathname.includes("/login")) router.push(`/${tenant}/home/${routes.library.meetups}`);
    },
    [pathname, router, tenant],
  );

  const authenticationHandler = useCallback(async () => {
    try {
      const attributes = await fetchUserAttributes();
      setUser({
        id: attributes["custom:_id"],
        name: attributes.name,
        email: attributes?.email,
        image: "",
        role: JSON.parse(attributes["custom:userRole"]),
        loggedIn: true,
      });
    } catch (err) {
      router.push(`/${tenant}/${routes.auth.login}`);
      setLoading(false);
      setUser(DEFAULT_USER);
    }
  }, [router, tenant]);

  useEffect(() => {
    console.log({ PUBLIC_ROUTES, pathname, isPublicRoute });
    // Skipping auth checking if the URL is public
    if (isPublicRoute) {
      return setLoading(false);
    }
    console.log(isPublicRoute);
    authenticationHandler();
  }, [authenticationHandler, isPublicRoute, pathname]);

  const handleSignIn = async (email: string, password: string, onSuccess: (user) => void, onError: (error) => void) => {
    try {
      const { isSignedIn } = await signIn({ username: email, password });
      await authenticationHandler();

      if (onSuccess) await onSuccess(user);
      if (isSignedIn) router.push(`/${tenant}/home/${routes.library.meetups}`);
    } catch (error) {
      notification("error", error?.message);
      if (onError) onError(error);
    }
  };

  const oAuthSignIn = async (provider: TProvider, onSuccess = (user: any) => {}, onError = (error: any) => {}) => {};
  const signOut = async () => {};

  return (
    <AuthContext.Provider
      value={{
        session,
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
  const { user, session, ...methods } = useContext(AuthContext);
  return methods;
};

export const useSession = () => {
  const { session } = useContext(AuthContext);
  return session;
};
