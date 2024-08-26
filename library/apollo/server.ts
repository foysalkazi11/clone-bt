import { HttpLink } from "@apollo/client";
import {
  registerApolloClient,
  ApolloClient,
  InMemoryCache,
} from "@apollo/experimental-nextjs-app-support";
import cache from "@graphql/cache";
import { format } from "date-fns";
import getUser from "utils/server/getUser";

export const { getClient } = registerApolloClient(() => {
  const { token, tenant } = getUser();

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
