"use client";
import React, { useEffect } from "react";
import "aws-amplify/auth/enable-oauth-listener";
import { useRouter } from "next/navigation";

const LandingPage = () => {
  const router = useRouter();
  useEffect(() => {
    const tenant = sessionStorage.getItem("oauth_tenant");
    if (tenant) {
      window.location.reload();
      window.location.replace(`/${tenant}`);
    }
  }, [router]);
  return <div>Landing Page for Bigtopa</div>;
};

export default LandingPage;
