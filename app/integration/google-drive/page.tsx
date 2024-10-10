"use client";
import { error } from "console";
import axios from "library/axios";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

const GoogleDriveIntegration = () => {
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  useEffect(() => {
    if (!code) return;
    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await axios.post("/drive/auth/session", {
          code,
        });
        const message: FrameMessage = {
          success: true,
          data: { token: response.data.access_token },
          error: null,
        };
        window.opener.postMessage(message, window.location.origin);
      } catch (error) {
        const message: FrameMessage = {
          success: false,
          data: null,
          error: error,
        };
        window.opener.postMessage(message, window.location.origin);
      }
      window.close();
    };
    if (code) {
      exchangeCodeForToken(code);
    }
  }, [code]);

  return <div>Connecting with the Google Drive...</div>;
};

export default GoogleDriveIntegration;
