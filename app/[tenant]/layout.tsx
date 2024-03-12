import TenantProvider from "context/Tenant.context";
import React from "react";

interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
}

const TenantLayout = ({ children, params }: TenantLayoutProps) => {
  return <TenantProvider slug={params.tenant}>{children}</TenantProvider>;
};
export default TenantLayout;
