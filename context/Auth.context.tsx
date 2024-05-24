"use client";
import { Amplify } from "aws-amplify";
import { signIn } from "aws-amplify/auth";

import React, { createContext, useContext } from "react";
import AmplifyConfig from "configs/aws";
import notification from "@atomic/atoms/Notification.component";
import { ITenantUser } from "utils/server/getUser";
import { DEFAULT_USER } from "data/users";

type TProvider = "Amazon" | "Google" | "Facebook" | "Apple" | "Cognito";

Amplify.configure(AmplifyConfig, { ssr: true });

interface IAuthContext {
  user: typeof DEFAULT_USER;
  signIn: (
    email: string,
    password: string,
    onSuccess?: ((user: ITenantUser) => void) | null,
    onError?: ((error: ITenantUser) => void) | null,
  ) => void;
  oAuthSignIn: (
    provider: TProvider,
    onSuccess?: (user: ITenantUser) => void,
    onError?: (error: ITenantUser) => void,
  ) => void;
  signOut: () => void;
}

const AuthContext = createContext<IAuthContext>({
  user: DEFAULT_USER,
  signIn: () => {},
  oAuthSignIn: () => {},
  signOut: () => {},
});

interface AuthProviderProps {
  user: ITenantUser;
  children: React.ReactNode;
}

const AuthProvider: React.FC<AuthProviderProps> = (props) => {
  const { user, children } = props;

  const handleSignIn = async (
    email: string,
    password: string,
    onSuccess?: ((user: ITenantUser) => void) | null,
    onError?: ((error: ITenantUser) => void) | null,
  ) => {
    try {
      await signIn({ username: email, password });
      if (onSuccess) await onSuccess(user);
    } catch (error: any) {
      notification("error", error?.message);
      if (onError) onError(error);
    }
  };

  const oAuthSignIn = async (
    provider: TProvider,
    onSuccess?: ((user: ITenantUser) => void) | null,
    onError?: ((error: ITenantUser) => void) | null,
  ) => {};

  const signOut = async () => {
    // setUser(DEFAULT_USER);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signIn: handleSignIn,
        oAuthSignIn,
        signOut,
      }}
    >
      {children}
      {/* {loading ? <Loader /> : children} */}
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
