import { HttpLink } from "@apollo/client";
import {
  registerApolloClient,
  ApolloClient,
  InMemoryCache,
} from "@apollo/experimental-nextjs-app-support";
import cache from "@graphql/cache";
import { format } from "date-fns";
import getUser from "utils/server/getUser";

export const { getClient } = registerApolloClient(async () => {
  const { token, tenant } = await getUser();

  return new ApolloClient({
    cache: new InMemoryCache(cache),
    link: new HttpLink({
      uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT,
      headers: {
        Authorization: token || "global",
        tenant_id: tenant,
        "x-local-time": format(new Date(), "yyyy-MM-dd"),
      },
    }),
  });
});
