import Header from "@atomic/organism/Header/space/Header.component";
import TenantProvider from "context/Tenant.context";
import React from "react";

interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
}

const TenantLayout = ({ children, params }: TenantLayoutProps) => {
  const { tenant } = params;

  return <TenantProvider slug={tenant}>{children}</TenantProvider>;
};

export default TenantLayout;
