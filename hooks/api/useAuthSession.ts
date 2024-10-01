import { Amplify } from "aws-amplify";
import { AuthTokens, JWT } from "@aws-amplify/core";
import { useEffect, useMemo, useState } from "react";
import { fetchAuthSession } from "aws-amplify/auth";
import amplifyConfig from "configs/aws";

Amplify.configure(amplifyConfig, { ssr: true });

interface Values {
  session?: any;
  tokens?: AuthTokens;
  idToken?: JWT;
  accessToken?: JWT;
  idTokenString?: string;
  accessTokenString?: string;
}
export function useAuthSession(): Values {
  const [session, setSession] = useState<any | undefined>(undefined);

  useEffect(() => {
    fetchAuthSession().then((data) => {
      setSession(data);
    });
  }, [setSession]);

  const tokens = useMemo(() => {
    return session?.tokens;
  }, [session]);

  const idToken = useMemo(() => {
    return tokens?.idToken;
  }, [tokens]);

  const idTokenString = useMemo(() => {
    return idToken?.toString();
  }, [idToken]);

  const accessToken = useMemo(() => {
    return tokens?.accessToken;
  }, [tokens]);

  const accessTokenString = useMemo(() => {
    return accessToken?.toString();
  }, [accessToken]);

  return {
    session,
    tokens,
    idToken,
    idTokenString,
    accessToken,
    accessTokenString,
  };
}
