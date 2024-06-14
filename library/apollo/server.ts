import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { registerApolloClient } from "@apollo/experimental-nextjs-app-support/rsc";
import cache from "@graphql/cache";
import { format } from "date-fns";
import { headers } from "next/headers";
import getUser from "utils/server/getUser";

export const { getClient } = registerApolloClient(() => {
  const { token } = getUser();
  const tenant = headers().get("Tenant") ?? "tenant";

  return new ApolloClient({
    cache: new InMemoryCache(cache),
    link: new HttpLink({
      uri: "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql",
      headers: {
        Tenant_id: tenant,
        CustomDate: format(new Date(), "yyyy-MM-dd"),
        Authorization: token || "global",
      },
    }),
  });
});
