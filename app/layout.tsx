import AuthProvider from "context/Auth.context";
import ApolloProvider from "context/Apollo.context";

import type { Metadata } from "next";
import "styles/globals.scss";

export const metadata: Metadata = {
  title: "Home - Space",
  description: "Blending101 Spaces",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <ApolloProvider>{children}</ApolloProvider>
        </AuthProvider>
        <div id="modal-portal" />
        <div id="tooltip-portal" />
      </body>
    </html>
  );
}
