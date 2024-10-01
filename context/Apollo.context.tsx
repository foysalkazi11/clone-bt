"use client";

import { ApolloNextAppProvider } from "@apollo/experimental-nextjs-app-support/ssr";
import { createApolloClient } from "library/apollo/client";
import { useUser } from "./Auth.context";
import { useParams } from "next/navigation";

function ApolloProvider({
  token,
  children,
}: React.PropsWithChildren<{ token: string }>) {
  const { tenant } = useParams<{ tenant: string }>();
  return (
    <ApolloNextAppProvider makeClient={() => createApolloClient(token, tenant)}>
      {children}
    </ApolloNextAppProvider>
  );
}

export default ApolloProvider;
