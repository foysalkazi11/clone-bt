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
  const [appSettingId, setAppSettingId] = useState<string | null>(null);
  const [appTenantId, setAppTenantId] = useState<string | null>(null);


  useEffect(() => {
    if (typeof window !== "undefined") {
      setAppSettingId(sessionStorage.getItem("appSettingId"));
      setAppTenantId(sessionStorage.getItem("appTenantId"));
    }
  }, []);

  useEffect(() => {
    if (!code || !appSettingId || !appTenantId) return;
    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await addons.post(
          "/notion/auth/session",
          {
            code,
            appId: appSettingId,
          },
          {
            headers: {
              Authorization: token,
              Tenant: appTenantId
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
  }, [code, token, appSettingId, appTenantId]);

  return error ? <AppIntegrationError placeholder="Notion" url="" /> : <Loader />;
};

export default NotionIntegration;
