"use client";
import { TenantGlobalInfoQuery } from "@type/graphql";
import React, { createContext, useContext } from "react";

interface TenantContext {
  id: string;
  name: string;
  /** Id and slug are the same */
  slug: string;
  description: string;
}

const TenantContext = createContext<TenantContext>({
  id: "",
  name: "",
  slug: "",
  description: "",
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
        slug,
        description: tenant?.description ?? "",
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
