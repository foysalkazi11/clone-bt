import { setContext } from "@apollo/client/link/context";
import { format } from "date-fns";

const TOKEN = process.env.NEXT_PUBLIC_TOKEN;

export const CHAT_CONFIG: any = {
  url: "https://o3lllnub7bec7ijumsxih7frsm.appsync-api.us-east-1.amazonaws.com/graphql",
  region: "us-east-1",
};

export const authLink = setContext((_, { headers }) => {
  // const token = getCognitoKey("idToken");
  // if (!token) return;
  return {
    headers: {
      ...headers,
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: TOKEN,
      tenantId: "blending",
      CustomDate: format(new Date(), "yyyy-MM-dd"),
    },
  };
});
