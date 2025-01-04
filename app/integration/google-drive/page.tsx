"use client";
import { useUser } from "context/Auth.context";
import { addons } from "library/axios";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

const GoogleDriveIntegration = () => {
  const { token, tenant } = useUser();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");
  useEffect(() => {
    if (!code) return;
    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await addons.post(
          "/google-drive/auth/session",
          {
            code,
            appId: sessionStorage.getItem("appSettingId"),
          },
          {
            headers: {
              Authorization: token,
              Tenant: sessionStorage.getItem("appTenantId"),
            },
          },
        );

        const message: FrameMessage = {
          type: "Notion",
          success: true,
          data: response.data.data,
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
