"use client";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import React, { useEffect } from "react";

const GoogleDriveIntegration = () => {
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");

    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await axios.post("/drive/auth/session", {
          code,
        });

        if (window) {
          window.opener.postMessage("XXX+++++XXX", window.location.origin);
        }

        // window.opener.postMessage("XXX+++++XXX", window.location.origin);

        console.log(response.data.data.access_token);
        sessionStorage.setItem(
          "google_drive_token",
          response.data.access_token,
        );
      } catch (error) {
        console.error("Error exchanging code for token:", error);
      }
    };
    if (code) {
      exchangeCodeForToken(code);
    }
  }, [searchParams]);

  return <div>GoogleDriveIntegration</div>;
};

export default GoogleDriveIntegration;
