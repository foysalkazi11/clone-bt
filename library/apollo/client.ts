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
import getCognitoKey from "utils/getCognitoKey";

export function createApolloClient() {
  const token = getCognitoKey("idToken") || process.env.NEXT_PUBLIC_TOKEN;

  const params = { tenant: "blending" };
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
      createSubscriptionHandshakeLink(config, new HttpLink({ uri: config.url })),
    ]),
  });
}
