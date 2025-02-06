import AuthProvider from "context/Auth.context";
import ApolloProvider from "context/Apollo.context";
// import { loadErrorMessages, loadDevMessages } from "@apollo/client/dev";

import { Inter, Roboto } from "next/font/google";

import "react-toastify/dist/ReactToastify.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "intl-tel-input/styles";
import "styles/main.scss";

import type { Metadata, Viewport } from "next";
import { ToastContainer } from "react-toastify";
import getUser from "utils/server/getUser";
import { config } from "@fortawesome/fontawesome-svg-core";
import BannerProvider from "context/Banner.context";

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

const APP_NAME = "BigTopa";
const APP_DEFAULT_TITLE = "Your Virtual space and meetup";
const APP_TITLE_TEMPLATE = "Virtual space and meetup";
const APP_DESCRIPTION = "Big Topa for your Virtual space and meetup";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  description: APP_DESCRIPTION,
  manifest: "/manifest.json",
  icons: [
    { rel: "apple-touch-icon", url: "/icons/apple-icon.png" },
    { rel: "icon", url: "/icons/favicon.ico" },
  ],
  // themeColor: "#fe5d1f",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_DEFAULT_TITLE,
    // startUpImage: [],
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
};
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
