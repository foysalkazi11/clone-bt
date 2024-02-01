"use client";
import { ApolloClient, ApolloProvider as ApolloContext, HttpLink, from } from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { CHAT_CONFIG } from "library/apollo";
import cache from "graphql/cache";
import React, { useMemo } from "react";
import { fetchAuthSession } from "aws-amplify/auth";
import { useUser } from "./Auth.context";

const ApolloProvider = ({ children }: { children: React.ReactNode }) => {
  const { id } = useUser();
  const token = useMemo(async () => {
    const { tokens } = await fetchAuthSession();
    return tokens?.idToken;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const config = {
    ...CHAT_CONFIG,
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: token,
    },
  };

  const client = new ApolloClient({
    link: from([createAuthLink(config), createSubscriptionHandshakeLink(config, new HttpLink({ uri: config.url }))]),
    cache,
    ssrMode: false,
    connectToDevTools: true,
  });

  return <ApolloContext client={client}>{children} </ApolloContext>;
};

export default ApolloProvider;
