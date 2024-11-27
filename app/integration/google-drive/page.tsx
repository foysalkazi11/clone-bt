"use client";
import { useMutation } from "@apollo/client";
import { MODIFY_INSTALLED_APP } from "@graphql/apps.graphql";
import { useUser } from "context/Auth.context";
import axios from "library/axios";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

const GoogleDriveIntegration = () => {
  const { token } = useUser();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  useEffect(() => {
    if (!code) return;
    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await axios.post(
          "/google-drive/auth/session",
          {
            code,
          },
          {
            headers: {
              Authorization: token,
            },
          },
        );

        const message: FrameMessage = {
          type: "Google_Drive",
          success: true,
          data: {
            appName: response.data.data.appName,
            accountId: response.data.data.accountId,
          },
          error: null,
        };

        window.opener.postMessage(message, window.location.origin);
      } catch (error) {
        const message: FrameMessage = {
          type: "Google_Drive",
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

  return <div>Connecting with the Google Drive...</div>;
};

export default GoogleDriveIntegration;
