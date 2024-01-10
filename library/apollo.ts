import { ApolloClient, HttpLink, from } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import cache from "graphql/cache";
import { format } from "date-fns";

const TOKEN = process.env.NEXT_PUBLIC_TOKEN;

/************* CHATTING APOLLO LINK SETUP *************/

export const CHAT_CONFIG: any = {
  url: "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql",
  region: "us-east-1",
};

/************* PRIMARY APOLLO LINK SETUP *************/

const MAIN_CONFIG = {
  url: "https://jqti5ncaczglfkfdwxctqcf774.appsync-api.us-east-1.amazonaws.com/graphql",
  region: "us-east-1",
};

const terminalLink = new HttpLink({
  uri: MAIN_CONFIG.url,
});

const authLink = setContext((_, { headers }) => {
  // const token = getCognitoKey("idToken");
  // if (!token) return;
  return {
    headers: {
      ...headers,
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: TOKEN,
      CustomDate: format(new Date(), "yyyy-MM-dd"),
    },
  };
});

const client = new ApolloClient({
  ssrMode: typeof window === "undefined",
  link: from([authLink, terminalLink]),
  cache,
  connectToDevTools: true,
});

export default client;
