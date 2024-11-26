"use client";
import { useUser } from "context/Auth.context";
import axios from "library/axios";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

const NotionIntegration = () => {
  const { token } = useUser();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  useEffect(() => {
    if (!code) return;
    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await axios.post(
          "/notion/auth/session",
          {
            code,
            appId: sessionStorage.getItem("appSettingId"),
          },
          {
            headers: {
              Authorization: token,
            },
          },
        );
        const message: FrameMessage = {
          type: "Notion",
          success: true,
          data: { token: response.data.data.appName },
          error: null,
        };
        window.opener.postMessage(message, window.location.origin);
      } catch (error) {
        const message: FrameMessage = {
          type: "Notion",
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
  }, [code, token]);

  return <div>Connecting with the Notion...</div>;
};

export default NotionIntegration;
