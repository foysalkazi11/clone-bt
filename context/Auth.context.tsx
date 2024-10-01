"use client";
import { Amplify } from "aws-amplify";
import { signIn } from "aws-amplify/auth";
import { signOut as awsSignOut } from "aws-amplify/auth";

import React, { createContext, useContext, useState } from "react";
import AmplifyConfig from "configs/aws";
import notification from "@atomic/atoms/Notification.component";
import { ITenantUser } from "utils/server/getUser";
import { DEFAULT_USER } from "data/users";
import { useParams } from "next/navigation";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";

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
  signOut: (redirect?: string) => void;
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
  const [profile, setProfile] = useState(user);

  const { tenant } = useParams<Params>();
  const socket = useActivitiyStatus(tenant, profile);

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

  const signOut = async (redirect?: string) => {
    socket?.close();
    setProfile(DEFAULT_USER);
    await awsSignOut();
    if (redirect) window.location.replace(redirect);
  };

  return (
    <AuthContext.Provider
      value={{
        user: profile,
        signIn: handleSignIn,
        oAuthSignIn: () => {},
        signOut,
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
  const { user, ...methods } = useContext(AuthContext);
  return methods;
};
