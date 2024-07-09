import Header from "@atomic/organism/Header/space/Header.component";
import { GET_TENANT_INFO } from "@graphql/tenant.graphql";
import TenantProvider from "context/Tenant.context";
import { getClient } from "library/apollo/server";
import React from "react";
import { AcceptRoomInviteMutation } from "../../types/server/graphql";

interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
}

const TenantLayout = async ({ children, params }: TenantLayoutProps) => {
  const { tenant } = params;

  const client = getClient();
  const { data } = await client.query({
    query: GET_TENANT_INFO,
    variables: {
      tenantId: tenant,
    },
  });

  const result = data.getATenantByTenantIdGlobal;
  return (
    <TenantProvider slug={tenant} tenant={result}>
      <Header
        type="DISCOVERY"
        tenant={params.tenant}
        tenantName={result.tenantName!}
      />
      {children}
    </TenantProvider>
  );
};

export default TenantLayout;
