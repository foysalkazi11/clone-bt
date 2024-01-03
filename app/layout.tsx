import ApolloProvider from "context/Apollo.context";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "styles/globals.scss";

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Home - Space",
  description: "Blending101 Spaces",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ApolloProvider>{children}</ApolloProvider>
      </body>
    </html>
  );
}
