"use client";
import Loader from "@atomic/atoms/Loader/Loader.component";
import {AppIntegrationError} from "@atomic/molecules/Docviewer/partials/Unsupported";
import { useUser } from "context/Auth.context";
import { addons } from "library/axios";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const NotionIntegration = () => {
  const { token, tenant } = useUser();
  const searchParams = useSearchParams();
  const code = searchParams.get("code");

  const [error, setError] = useState(false);

  useEffect(() => {
    if (!code) return;
    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await addons.post(
          "/notion/auth/session",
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
        setError(true);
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

  return error ? <AppIntegrationError placeholder="Notion" url="" /> : <Loader />;
};

export default NotionIntegration;
