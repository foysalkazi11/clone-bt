import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import { registerApolloClient } from "@apollo/experimental-nextjs-app-support/rsc";
import cache from "@graphql/cache";
import { format } from "date-fns";
import { createAuthLink } from "aws-appsync-auth-link";
import { createSubscriptionHandshakeLink } from "aws-appsync-subscription-link";
import { cookies } from "next/headers";

export const { getClient } = registerApolloClient(() => {
  const cookie = cookies();
  const idToken = cookie.getAll().find((cookie) => /idToken/.test(cookie.name));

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
      jwtToken: idToken?.value,
    },
  };

  return new ApolloClient({
    cache: new InMemoryCache(cache),
    link: ApolloLink.from([
      authLink,
      createAuthLink(config),
      createSubscriptionHandshakeLink(config, new HttpLink({ uri: config.url })),
    ]),
  });
});
