"use client";
import { CognitoHostedUIIdentityProvider } from "@aws-amplify/auth/lib/types";
import { Amplify, Auth } from "aws-amplify";
import { usePathname, useRouter } from "next/navigation";
import React, { Dispatch, Fragment, createContext, useCallback, useContext, useEffect, useState } from "react";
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
  recipeCompareLength: number;
  ingredientCompareLength: number;
};

const DEFAULT_USER: DEFAULT_USER_TYPE = {
  id: "",
  name: "",
  email: "",
  image: "https://avatars.githubusercontent.com/u/49331249?v=4",
  ingredientCompareLength: 0,
  recipeCompareLength: 0,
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

// CONTEXT WRAPPER: PROVIDES AUTH
interface AuthProviderProps {
  activeUser?: {
    name: string;
    expiresIn?: number;
  };
  children: React.ReactNode;
}

// NEED TO REMOVE ALL THE ANY OPERATORS
const AuthProvider: React.FC<AuthProviderProps> = (props) => {
  const { children } = props;

  const router = useRouter();
  const pathname = usePathname();

  const [state, setState] = useState(DEFAULT_LOGIN_STATE);
  const [user, setUser] = useState(DEFAULT_USER);
  const [session, setSession] = useState<any>(null);
  const getUser = useAuth();

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

  // useEffect(() => {
  //   // Skipping auth checking if the URL is public
  //   if (isPublicRoute) {
  //     return setState({
  //       isChecking: false,
  //       isLogin: true, // To stop showing loader
  //     });
  //   }

  //   Auth.currentAuthenticatedUser()
  //     .then(sessionHandler)
  //     .catch((error) => {
  //       // Persisting the previous URL to redirect back to it after auth success
  //       sessionStorage.setItem("prevURL", router.asPath);
  //       // To show loader for some extra time
  //       setTimeout(() => {
  //         if (router.pathname.includes("/extension")) {
  //           setState({
  //             isChecking: false,
  //             isLogin: true,
  //           });
  //         } else {
  //           setState({
  //             isChecking: false,
  //             isLogin: false,
  //           });
  //           router.push(routes.auth.login);
  //         }
  //       }, 2000);
  //     });

  //   // Skipping router property
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [sessionHandler]);

  const sessionHandler = useCallback(
    async (session) => {
      if (!session) return;
      setSession(session);

      console.log(session);
      // try {
      //   const profile = await getUser(session);

      //   setUser({
      //     id: profile?._id,
      //     name: profile?.displayName,
      //     email: profile?.email,
      //     image: profile?.image,
      //     ingredientCompareLength: profile?.wikiCompareCount,
      //     recipeCompareLength: profile?.compareLength,
      //   });

      setState({
        isChecking: false,
        isLogin: true,
      });

      //   // Getting the pageUrl from which redirection happened
      //   const redirectURL = profile?.isCreated ? sessionStorage.getItem("prevURL") || "/" : "/user/profile";

      //   // Clearing the session
      //   sessionStorage.removeItem("prevURL");

      // Redirect should happen only for login page
      if (pathname.includes("/login")) router.push(`/blending/home/${routes.library.meetups}`);

      //   // Storing in the cookies to make it accessible in the www.blending101.com
      //   const oneMonthInSeconds = 30 * 24 * 60 * 60;
      //   document.cookie = `isLoggedIn=true; domain=.blending101.com; max-age=${oneMonthInSeconds}; SameSite=Strict; path=/`;

      //   return profile;
      // } catch (error) {
      //   console.log(error);
      //   throw new Error("Failed to login");
      // }
    },
    [pathname, router],
  );

  const signIn = async (
    email: string,
    password: string,
    onSuccess = (user: any) => {},
    onError = (error: any) => {},
  ) => {
    Auth.signIn(email, password)
      .then(async (user) => await sessionHandler(user))
      .then(async (user) => await onSuccess(user))
      .catch((error) => {
        notification("error", error?.message);
        onError(error);
      });
  };

  const oAuthSignIn = async (provider: TProvider, onSuccess = (user: any) => {}, onError = (error: any) => {}) => {
    Auth.federatedSignIn({
      provider: CognitoHostedUIIdentityProvider[provider],
    })
      .then(async (user) => await sessionHandler(user))
      .then(async (user) => await onSuccess(user))
      .catch((error) => {
        console.log(error);
        notification("error", error?.message);
        onError(error);
      });
  };

  const signOut = async () => {
    try {
      await Auth.signOut();
      setUser(DEFAULT_USER);
      router.push("/login");

      // We should remove the cookie when the user logs out
      // document.cookie = "";
    } catch (error: any) {
      notification("error", error?.message);
    }
  };

  // if (!isPublicRoute && state.isChecking) return <Loader />;
  // if (!state.isChecking && !state.isLogin) return <Fragment />;

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        signIn,
        oAuthSignIn,
        signOut,
        setUser,
      }}
    >
      {children}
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
