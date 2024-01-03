import { ApolloClient, HttpLink, from } from "@apollo/client";
import { setContext } from "@apollo/client/link/context";
import cache from "graphql/cache";
import { format } from "date-fns";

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
      Authorization:
        "eyJraWQiOiJtbDQzNlRuQ0l6ZzVpUzlqdlpTRmRwTnB1eWlsR0d0c0pDd1J6YVdQR1ZJPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiJjZWJkNDFhZi1kNjM1LTQ1NTMtYWZiMS0wNjgxYTU5ZmE2ZDQiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfbnExRjRRTDAxIiwiY29nbml0bzp1c2VybmFtZSI6ImNlYmQ0MWFmLWQ2MzUtNDU1My1hZmIxLTA2ODFhNTlmYTZkNCIsIm9yaWdpbl9qdGkiOiI4ZTAyYmY0MC03NmYyLTQyZjItOWJkMi1hZTk3NDExYTJkNDciLCJhdWQiOiIzbzRkM3ZqZTJyc2ZrcDEzZ25iamhvNWhoZSIsImV2ZW50X2lkIjoiYTdkYjA5MTQtYTYwNS00YzE3LTg0YzQtNWU0ODU2NmNkZjMyIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MDM0MTgxNDYsImV4cCI6MTcwNDI3MzEwOSwiaWF0IjoxNzA0MTg2NzA5LCJqdGkiOiIyNDU5ODBhOC1hOGRkLTRlMzMtYmMyNy1mOGNhZmYzMjRjZDEiLCJlbWFpbCI6Im1kZm95c2Fsa2F6aUBnbWFpbC5jb20ifQ.EXfzPlljFdFvtL7EK7PbQmZUNFTZp2EZmk6DFEBXjNO1dfeI3n2mPJq96vUxmq4wKVBFI6hQIUq0FVpt84YI01Umi2kP4RbAM8_-wcXI3Tt-AjOMp7iSMI5_bS2hDOhzP-G8-oQ6yGKXdHprk8dv5KVlsO7DNSfQE0AAB8hrTIEqqy6oBIzMYWF-nZ0V5bgAWKLAlrUCm6TQGE4jQfMtY3zK5ZRpmLq2ctx0OzPNrd8ev4KsSWy_rBArZukA373yQmfCdBHUyA4xlAx0hjV0kkhKzrvdWJn7fmwrX6esRX1sY7a00umgHCY4nNJEiQ4skRj9czQrEDE18BQpof92Lw",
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
