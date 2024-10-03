"use client";
import { redirect, useSearchParams } from "next/navigation";
import React, { useEffect } from "react";
import axios from "axios";

const NotionIntegration = () => {
  const searchParams = useSearchParams();

  // useEffect(() => {
  //   const code = searchParams.get("code");

  //   const exchangeCodeForToken = async (code: string) => {
  //     try {
  //       const response = await axios.post("http://localhost:8080/notion", {
  //         code,
  //       });
  //       sessionStorage.setItem("notion_token", response.data.data.access_token);
  //     } catch (error) {
  //       console.error("Error exchanging code for token:", error);
  //     }
  //   };
  //   if (code) {
  //     exchangeCodeForToken(code);
  //   }
  // }, [searchParams]);

  // useEffect(() => {
  //   if (sessionStorage.getItem("notion_token")) {
  //     redirect("/blending/home/apps/notion");
  //   }
  // });

  return <div>Authenticating...</div>;
};

export default NotionIntegration;
