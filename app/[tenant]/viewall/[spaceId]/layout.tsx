"use client";
import { GET_TENANT_INFO } from "@graphql/tenant.graphql";
import TenantProvider from "context/Tenant.context";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";
import { getClient } from "library/apollo/server";
import React from "react";

interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
}

const ViewAllLayout = ({ children, params }: TenantLayoutProps) => {
  const { tenant } = params;
  // const client = getClient();
  // const { data } = await client.query({
  //   query: GET_TENANT_INFO,
  //   variables: {
  //     tenantId: tenant,
  //   },
  // });
  // const result = data.getATenantByTenantIdGlobal;
  useActivitiyStatus(tenant);

  return <div>{children}</div>;
};

export default ViewAllLayout;
