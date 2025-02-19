import AuthProvider from "context/Auth.context";
import ApolloProvider from "context/Apollo.context";
// import { loadErrorMessages, loadDevMessages } from "@apollo/client/dev";

import { Inter, Roboto } from "next/font/google";

import "react-toastify/dist/ReactToastify.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "intl-tel-input/styles";

import "styles/main.scss";
// import "./globals.css";

import type { Metadata, Viewport } from "next";
import { ToastContainer } from "react-toastify";
import getUser from "utils/server/getUser";
import { config } from "@fortawesome/fontawesome-svg-core";
import BannerProvider from "context/Banner.context";
import { createMetadata } from "utils/createMetadata";

// // if you want to see apollo dev log messages, uncomment the following block
// if (process.env.NODE_ENV === "development") {
//   // Adds messages only in a dev environment
//   loadDevMessages();
//   loadErrorMessages();
// }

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

export const metadata: Metadata = createMetadata();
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
      <body>
        <div id="modal-portal" />
        <div id="banner-portal" />
        <div id="tooltip-portal" />
        <div id="bottom-menu-portal" />
        <div id="emoji-drawer" />
        <ApolloProvider token={user.token}>
          <AuthProvider user={user}>
            <BannerProvider>{children}</BannerProvider>
          </AuthProvider>
        </ApolloProvider>
        <ToastContainer />
      </body>
    </html>
  );
}

export default RootLayout;
