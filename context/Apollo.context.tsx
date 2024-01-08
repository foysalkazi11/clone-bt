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

const TOKEN =
  "eyJraWQiOiJtbDQzNlRuQ0l6ZzVpUzlqdlpTRmRwTnB1eWlsR0d0c0pDd1J6YVdQR1ZJPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiJjZWJkNDFhZi1kNjM1LTQ1NTMtYWZiMS0wNjgxYTU5ZmE2ZDQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfbnExRjRRTDAxIiwiY29nbml0bzp1c2VybmFtZSI6ImNlYmQ0MWFmLWQ2MzUtNDU1My1hZmIxLTA2ODFhNTlmYTZkNCIsIm9yaWdpbl9qdGkiOiI3MzY3NjI1Yi01NjRlLTQ4MGYtYTA5NS1jNzJiZTFlNzMxZGIiLCJhdWQiOiIzbzRkM3ZqZTJyc2ZrcDEzZ25iamhvNWhoZSIsImV2ZW50X2lkIjoiNTllYmU1NGMtYmRkMy00ZWJhLTg4MGYtMDQ0NzQ4MjhkODYwIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MDM1MDQ2NjEsImV4cCI6MTcwNDc4MTgwOSwiaWF0IjoxNzA0Njk1NDA5LCJqdGkiOiIzNmMzYzIxYy1lY2M3LTQ1NTYtOTY0Mi03ZTc2NDBiMzM0ZDgiLCJlbWFpbCI6Im1kZm95c2Fsa2F6aUBnbWFpbC5jb20ifQ.byfaGQSS2On97hLJOdM5EZMp_a15KXGNmDxEhGXdYgR5QVKD4MOxRH3lvkhW42yzRYgQBXhjg9XHHdCihplOTGDMHXHcjfoDPyf_itP6mHvZi6iPzUNjbTZujdmtnu8Ykq94PJgN7lEOHv8nIpXyZJ68QMD__01Q_WG7xuFf9F09pQZMnZb406dVwzwTTAiGSxVe5GMGGw2NaY2W8RYc_P9X45jtGr0drWWhx85Slw8VslrhxeRZF8r6i8ERMKCySRk7WOoN77bF5v0FD-uJdtOKvCnaZSJ3Oc9qfE5Z40VxvxyDMp-GgCOxckfMrpGhw4hlGLqhg27yUfwcYKe-og";

const ApolloProvider = ({ children }) => {
  const config = {
    ...CHAT_CONFIG,
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: TOKEN,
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
