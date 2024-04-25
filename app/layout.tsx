import AuthProvider from "context/Auth.context";
import ApolloProvider from "context/Apollo.context";
import "react-toastify/dist/ReactToastify.css";

// react calender css
import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";

// react date range picker
import "@wojtekmaj/react-daterange-picker/dist/DateRangePicker.css";

import type { Metadata } from "next";
import "styles/globals.scss";
import { ToastContainer } from "react-toastify";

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
        <ToastContainer />
        <div id="modal-portal" />
        <div id="tooltip-portal" />
        <div id="bottom-menu-portal" />
      </body>
    </html>
  );
}
