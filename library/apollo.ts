import { ApolloClient, HttpLink, from } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import cache from "graphql/cache";
import { format } from "date-fns";

const TOKEN =
  "eyJraWQiOiJtbDQzNlRuQ0l6ZzVpUzlqdlpTRmRwTnB1eWlsR0d0c0pDd1J6YVdQR1ZJPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiJjZWJkNDFhZi1kNjM1LTQ1NTMtYWZiMS0wNjgxYTU5ZmE2ZDQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfbnExRjRRTDAxIiwiY29nbml0bzp1c2VybmFtZSI6ImNlYmQ0MWFmLWQ2MzUtNDU1My1hZmIxLTA2ODFhNTlmYTZkNCIsIm9yaWdpbl9qdGkiOiI3MzY3NjI1Yi01NjRlLTQ4MGYtYTA5NS1jNzJiZTFlNzMxZGIiLCJhdWQiOiIzbzRkM3ZqZTJyc2ZrcDEzZ25iamhvNWhoZSIsImV2ZW50X2lkIjoiNTllYmU1NGMtYmRkMy00ZWJhLTg4MGYtMDQ0NzQ4MjhkODYwIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MDM1MDQ2NjEsImV4cCI6MTcwNDc4MTgwOSwiaWF0IjoxNzA0Njk1NDA5LCJqdGkiOiIzNmMzYzIxYy1lY2M3LTQ1NTYtOTY0Mi03ZTc2NDBiMzM0ZDgiLCJlbWFpbCI6Im1kZm95c2Fsa2F6aUBnbWFpbC5jb20ifQ.byfaGQSS2On97hLJOdM5EZMp_a15KXGNmDxEhGXdYgR5QVKD4MOxRH3lvkhW42yzRYgQBXhjg9XHHdCihplOTGDMHXHcjfoDPyf_itP6mHvZi6iPzUNjbTZujdmtnu8Ykq94PJgN7lEOHv8nIpXyZJ68QMD__01Q_WG7xuFf9F09pQZMnZb406dVwzwTTAiGSxVe5GMGGw2NaY2W8RYc_P9X45jtGr0drWWhx85Slw8VslrhxeRZF8r6i8ERMKCySRk7WOoN77bF5v0FD-uJdtOKvCnaZSJ3Oc9qfE5Z40VxvxyDMp-GgCOxckfMrpGhw4hlGLqhg27yUfwcYKe-og";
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
