"use client";
import {
  ApolloClient,
  ApolloProvider as ApolloContext,
  DocumentNode,
  HttpLink,
  MutationHookOptions,
  NormalizedCacheObject,
  OperationVariables,
  QueryHookOptions,
  from,
  useMutation,
  useQuery,
} from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { CHAT_CONFIG, authLink } from "library/apollo";
import cache from "graphql/cache";
import React, { createContext, useContext } from "react";

const TOKEN = process.env.NEXT_PUBLIC_TOKEN;

const ApolloProvider = ({ children }: { children: React.ReactNode }) => {
  const config = {
    ...CHAT_CONFIG,
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: TOKEN,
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

export const useAWSQuery = (query: DocumentNode, options?: any) => useQuery(query, options);
export const useAWSMutation = useMutation;

export default ApolloProvider;
