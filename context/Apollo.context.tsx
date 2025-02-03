"use client";

import { ApolloNextAppProvider } from "@apollo/experimental-nextjs-app-support";
import { createApolloClient } from "library/apollo/client";
import { useParams } from "next/navigation";
import { useMemo } from "react";

function ApolloProvider({
  token,
  children,
}: React.PropsWithChildren<{ token: string }>) {
  const { tenant } = useParams<{ tenant: string }>();
  const client = useMemo(
    () => () => createApolloClient(token, tenant),
    [tenant, token],
  );
  return (
    <ApolloNextAppProvider makeClient={client}>
      {children}
    </ApolloNextAppProvider>
  );
}

export default ApolloProvider;
