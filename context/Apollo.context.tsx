"use client";

import { ApolloNextAppProvider } from "@apollo/experimental-nextjs-app-support/ssr";
import { createApolloClient } from "library/apollo/client";
import { useUser } from "./Auth.context";

function ApolloProvider({ children }: React.PropsWithChildren) {
  const { token } = useUser();
  console.log(token);
  return <ApolloNextAppProvider makeClient={() => createApolloClient(token)}>{children}</ApolloNextAppProvider>;
}

export default ApolloProvider;
