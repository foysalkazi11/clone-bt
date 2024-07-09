"use client";
import React, { createContext, useContext } from "react";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";
import { TenantQuery } from "@type/graphql";

interface TenantContext {
  id: string;
  name: string;
  logo: string;
  banner: string;
  primaryColor: string;
  secondaryColor: string;
}

const TenantContext = createContext<TenantContext>({
  id: "",
  name: "",
  logo: "",
  banner: "",
  primaryColor: "",
  secondaryColor: "",
});

interface TenantProviderProps {
  slug: string;
  tenant: TenantQuery["getATenantByTenantIdGlobal"];
  children: React.ReactNode;
}

const TenantProvider: React.FC<TenantProviderProps> = (props) => {
  const { slug, tenant, children } = props;
  useActivitiyStatus(slug);
  return (
    <TenantContext.Provider
      value={{
        id: tenant?.tenantId ?? slug,
        name: tenant?.tenantName ?? "",
        logo: tenant?.logo ?? "",
        banner: tenant?.banner ?? "",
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
