"use client";
import TenantProvider from "context/Tenant.context";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";
import React from "react";

interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
}

const ViewAllLayout = ({ children, params }: TenantLayoutProps) => {
  const { tenant } = params;

  useActivitiyStatus(tenant);

  return <TenantProvider slug={tenant}>{children}</TenantProvider>;
};

export default ViewAllLayout;
