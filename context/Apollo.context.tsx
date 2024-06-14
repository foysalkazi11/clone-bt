"use client";

import { ApolloNextAppProvider } from "@apollo/experimental-nextjs-app-support/ssr";
import { createApolloClient } from "library/apollo/client";
import { useUser } from "./Auth.context";
import { useParams } from "next/navigation";

function ApolloProvider({ children }: React.PropsWithChildren) {
  const { tenant } = useParams<{ tenant: string }>();
  const { token } = useUser();
  return (
    <ApolloNextAppProvider makeClient={() => createApolloClient(token, tenant)}>
      {children}
    </ApolloNextAppProvider>
  );
}

export default ApolloProvider;
