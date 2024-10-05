"use client";
import { redirect, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import axios from "axios";

const NotionIntegration = () => {
  const searchParams = useSearchParams();

  useEffect(() => {
    const code = searchParams.get("code");

    const exchangeCodeForToken = async (code: string) => {
      try {
        const response = await axios.post(
          "http://localhost:3001/api/v1/notion",
          {
            code,
          },
        );
        // window.opener.postMessage("XXX+++++XXX", window.location.origin);
        console.log(response.data.data.access_token);
        sessionStorage.setItem("notion_token", response.data.data.access_token);
      } catch (error) {
        console.error("Error exchanging code for token:", error);
      }
    };
    if (code) {
      exchangeCodeForToken(code);
    }
  }, [searchParams]);

  return <div>Authenticating...</div>;
};

export default NotionIntegration;
