import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { registerApolloClient } from "@apollo/experimental-nextjs-app-support/rsc";
import cache from "@graphql/cache";
import { format } from "date-fns";
import { cookies, headers } from "next/headers";

export const { getClient } = registerApolloClient(() => {
  const cookie = cookies();
  const idToken = cookie.getAll().find((cookie) => /idToken/.test(cookie.name));

  const tenant = headers().get("Tenant")!;

  return new ApolloClient({
    cache: new InMemoryCache(cache),
    link: new HttpLink({
      uri: "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql",
      headers: {
        Tenant_id: tenant,
        CustomDate: format(new Date(), "yyyy-MM-dd"),
        Authorization: idToken?.value || "global",
      },
    }),
  });
});
