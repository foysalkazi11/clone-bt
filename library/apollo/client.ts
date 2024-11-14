import { ApolloLink, HttpLink } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import {
  NextSSRApolloClient,
  NextSSRInMemoryCache,
  SSRMultipartLink,
} from "@apollo/experimental-nextjs-app-support/ssr";
import cache from "@graphql/cache";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";

import { format } from "date-fns";

export function createApolloClient(token: string, tenant: string = "tenant") {
  const authLink = setContext((_, { headers }) => {
    return {
      headers: {
        ...headers,
        tenant_id: tenant,
        "x-local-time": format(new Date(), "yyyy-MM-dd"),
      },
    };
  });

  const config: any = {
    url: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
    region: "us-east-1",
    auth: {
      type: "AMAZON_COGNITO_USER_POOLS",
      apiKey: "da2-6zuo7fy3arbmvhwidpqywpxbgq",
      jwtToken: token,
    },
  };

  return new NextSSRApolloClient({
    cache: new NextSSRInMemoryCache(cache),
    link: ApolloLink.from([
      ...(typeof window === "undefined"
        ? [
            new SSRMultipartLink({
              stripDefer: true,
            }),
          ]
        : []),
      authLink,
      createAuthLink(config),
      createSubscriptionHandshakeLink(
        config,
        new HttpLink({ uri: config.url }),
      ),
    ]),
  });
}
