"use client";
import { ApolloClient, ApolloProvider as ApolloContext, HttpLink, from } from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { CHAT_CONFIG, authLink } from "library/apollo";
import cache from "graphql/cache";
import React, { createContext, useContext } from "react";
import { useSession } from "./Auth.context";

const TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const ApolloProvider = ({ children }: { children: React.ReactNode }) => {
  const session = useSession();
  const config = {
    ...CHAT_CONFIG,
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: session?.signInUserSession.accessToken.jwtToken,
    },
  };

  console.log(session?.signInUserSession.accessToken.jwtToken);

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
