"use client";

import { ApolloNextAppProvider } from "@apollo/experimental-nextjs-app-support/ssr";
import { createApolloClient } from "library/apollo/client";

function ApolloProvider({ children, token }: React.PropsWithChildren<{ token: string }>) {
  return <ApolloNextAppProvider makeClient={() => createApolloClient(token)}>{children}</ApolloNextAppProvider>;
}

export default ApolloProvider;
