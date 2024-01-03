"use client";
import {
  ApolloClient,
  ApolloProvider as ApolloWrapper,
  DocumentNode,
  HttpLink,
  MutationHookOptions,
  NormalizedCacheObject,
  QueryHookOptions,
  from,
  useMutation,
  useQuery,
} from "@apollo/client";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import client, { CHAT_CONFIG } from "library/apollo";
import cache from "graphql/cache";
import React, { createContext, useContext } from "react";

import { useSession } from "./Auth.context";

interface IApolloContext {
  client: ApolloClient<NormalizedCacheObject>;
}

const ApolloContext = createContext<IApolloContext>({
  client: null,
});

const ApolloProvider = ({ children }) => {
  const session = useSession();
  const config = {
    ...CHAT_CONFIG,
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: session?.signInUserSession?.accessToken?.jwtToken,
    },
  };

  const chatClient = new ApolloClient({
    link: from([createAuthLink(config), createSubscriptionHandshakeLink(config, new HttpLink({ uri: config.url }))]),
    cache,
    ssrMode: false,
    connectToDevTools: true,
  });

  return (
    <ApolloWrapper client={client}>
      <ApolloContext.Provider value={{ client: chatClient }}>{children}</ApolloContext.Provider>
    </ApolloWrapper>
  );
};

interface AWSQueryOptions<TData, TVariables> extends QueryHookOptions<TData, TVariables> {}

export const useAWSQuery = <TData = any, TVariables = any>(
  query: DocumentNode,
  options?: AWSQueryOptions<TData, TVariables>,
) => {
  const { client } = useContext(ApolloContext);

  return useQuery<TData, TVariables>(query, { ...options, client });
};

interface AWSMutationOptions<TData = any, TVariables = any> extends MutationHookOptions<TData, TVariables> {}

export const useAWSMutation = <TData = any, TVariables = any>(
  mutation: DocumentNode,
  options?: AWSMutationOptions<TData, TVariables>,
) => {
  const { client } = useContext(ApolloContext);

  return useMutation<TData, TVariables>(mutation, { ...options, client });
};

export default ApolloProvider;
