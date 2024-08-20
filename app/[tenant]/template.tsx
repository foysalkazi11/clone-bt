"use client";
import useNotification from "hooks/api/useNotification";
import { useParams } from "next/navigation";
import React from "react";

const TenantLayout = ({ children }: { children: React.ReactNode }) => {
  // const { space } = useParams<Params>();
  // useNotification(space);
  return children;
};

export default TenantLayout;
