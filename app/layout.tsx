import AuthProvider from "context/Auth.context";
import ApolloProvider from "context/Apollo.context";
import { Inter, Roboto } from "next/font/google";

import "react-toastify/dist/ReactToastify.css";

// react calender css
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";

// react date range picker
import "@wojtekmaj/react-daterange-picker/dist/DateRangePicker.css";

import type { Metadata } from "next";
import "styles/main.scss";
import { ToastContainer } from "react-toastify";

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

export const metadata: Metadata = {
  title: "Home - Space",
  description: "Blending101 Spaces",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={[inter.variable, roboto.variable].join(" ")}>
      <body>
        <AuthProvider>
          <ApolloProvider>{children}</ApolloProvider>
        </AuthProvider>
        <ToastContainer />
        <div id="modal-portal" />
        <div id="tooltip-portal" />
        <div id="bottom-menu-portal" />
      </body>
    </html>
  );
}
