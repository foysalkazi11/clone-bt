"use client";
import { ApolloClient, ApolloProvider as ApolloContext, HttpLink, from } from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import cache from "graphql/cache";
import React, { useMemo } from "react";
import { setContext } from "@apollo/client/link/context";
import { format } from "date-fns";
import { useParams } from "next/navigation";
import getCognitoKey from "utils/getCognitoKey";
import { useUser } from "./Auth.context";

const ApolloProvider = ({ children }: { children: React.ReactNode }) => {
  const params = useParams<{ tenant: string }>();
  const { token } = useUser();
  // const token = useMemo(() => {
  //   if (typeof window !== "undefined") {
  //     return getCognitoKey("idToken") || process.env.NEXT_PUBLIC_TOKEN;
  //   }
  //   return "";
  // }, []);

  const authLink = setContext((_, { headers }) => {
    return {
      headers: {
        ...headers,
        tenant_id: params.tenant || "tenant",
        CustomDate: format(new Date(), "yyyy-MM-dd"),
      },
    };
  });

  const config: any = {
    url: "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql",
    region: "us-east-1",
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: token,
    },
  };

  const client = new ApolloClient({
    link: from([
      authLink,
      createAuthLink(config),
      createSubscriptionHandshakeLink(config, new HttpLink({ uri: config.url })),
    ]),
    cache,
    ssrMode: false,
    connectToDevTools: true,
  });

  return <ApolloContext client={client}>{children} </ApolloContext>;
};

export default ApolloProvider;
