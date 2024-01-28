"use client";
import { ApolloClient, ApolloProvider as ApolloContext, ApolloLink, HttpLink, from } from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { CHAT_CONFIG } from "library/apollo";
import cache from "graphql/cache";
import React from "react";
import { useSession } from "./Auth.context";
import { setContext } from "@apollo/client/link/context";
import { format } from "date-fns";

const ApolloProvider = ({ children }: { children: React.ReactNode }) => {
  const session = useSession();
  const token = session?.signInUserSession.accessToken.jwtToken;

  const config = {
    ...CHAT_CONFIG,
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: token,
    },
  };

  const authLink = setContext((_, { headers }) => {
    if (!token) return;
    return {
      headers: {
        ...headers,
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: token,
        tenantId: "blending",
        CustomDate: format(new Date(), "yyyy-MM-dd"),
      },
    };
  });

  const client = new ApolloClient({
    link: from([createAuthLink(config), createSubscriptionHandshakeLink(config, new HttpLink({ uri: config.url }))]),
    cache,
    ssrMode: false,
    connectToDevTools: true,
  });

  return <ApolloContext client={client}>{children} </ApolloContext>;
};

export default ApolloProvider;
