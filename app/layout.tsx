import AuthProvider from "context/Auth.context";
import ApolloProvider from "context/Apollo.context";
// import { loadErrorMessages, loadDevMessages } from "@apollo/client/dev";

import { Inter, Roboto } from "next/font/google";

import "styles/main.scss";
import "./global.css";

import type { Metadata, ResolvingMetadata, Viewport } from "next";
import getUser from "utils/server/getUser";
import NavigationProgressBar from "partials/NavigationProgressBar";
import Toaster from "partials/Toaster";
import BannerProvider from "context/Banner.context";
import { createDynamicMetadata } from "utils/createMetadata";

import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-roboto",
  display: "swap",
});

export async function generateMetadata(
  props: { children: React.ReactNode },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return await createDynamicMetadata(
    { params: undefined, searchParams: undefined },
    parent,
  );
}
export const viewport: Viewport = {
  themeColor: "#fe5d1f",
};

async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  const params = user.tenant;
  return (
    <html lang="en" className={[inter.variable, roboto.variable].join(" ")}>
      <head>
        <link
          rel="stylesheet"
          href={`${process.env.NEXT_PUBLIC_IMAGE_DOMAIN}/${params}/variable.css?v=${Date.now()}`}
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1"
        ></meta>
      </head>
      <body suppressHydrationWarning>
        <div id="modal-portal" />
        <div id="banner-portal" />
        <div id="tooltip-portal" />
        <div id="bottom-menu-portal" />
        <div id="emoji-drawer" />
        <ApolloProvider token={user.token}>
          <AuthProvider user={user}>
            <BannerProvider>
              <NavigationProgressBar />
              {children}
            </BannerProvider>
          </AuthProvider>
        </ApolloProvider>
        <Toaster />
      </body>
    </html>
  );
}

export default RootLayout;
