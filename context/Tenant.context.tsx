"use client";
import { TenantGlobalInfoQuery } from "@type/graphql";
import React, { createContext, useContext } from "react";

interface TenantContext {
  id: string;
  name: string;
  logo: string;
  banner: string;
  hubCover: string;
  primaryColor: string;
  secondaryColor: string;
}

const TenantContext = createContext<TenantContext>({
  id: "",
  name: "",
  logo: "",
  banner: "",
  hubCover: "",
  primaryColor: "",
  secondaryColor: "",
});

interface TenantProviderProps {
  slug: string;
  tenant: TenantGlobalInfoQuery["getATenantByTenantIdGlobal"];
  children: React.ReactNode;
}

const TenantProvider: React.FC<TenantProviderProps> = (props) => {
  const { slug, tenant, children } = props;
  return (
    <TenantContext.Provider
      value={{
        id: tenant?.tenantId ?? slug,
        name: tenant?.tenantName ?? "",
        logo: tenant?.logo ?? "",
        banner: tenant?.banner ?? "",
        hubCover: tenant?.hubCover ?? "",
        primaryColor: tenant?.primaryColor ?? "",
        secondaryColor: tenant?.secondaryColor ?? "",
      }}
    >
      {children}
    </TenantContext.Provider>
  );
};

export default TenantProvider;

export const useTenant = () => {
  return useContext(TenantContext);
};
