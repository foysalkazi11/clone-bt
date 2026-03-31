"use client";
import { TenantGlobalInfoQuery } from "@type/graphql";
import React, { createContext, useContext, useState } from "react";
type TypeHomePageView = "Discovery" | "Dashboard";
interface TenantContext {
  id: string;
  name: string;
  /** Id and slug are the same */
  slug: string;
  description: string;
  homepageView: TypeHomePageView;
  toggleHomePageView: () => void;
}

const TenantContext = createContext<TenantContext>({
  id: "",
  name: "",
  slug: "",
  description: "",
  homepageView: "Discovery",
  toggleHomePageView: () => {},
});

interface TenantProviderProps {
  slug: string;
  tenant: TenantGlobalInfoQuery["getATenantByTenantIdGlobal"] | null;
  children: React.ReactNode;
}

const TenantProvider: React.FC<TenantProviderProps> = (props) => {
  const { slug, tenant, children } = props;
  const [homepageView, setHomePageView] =
    useState<TypeHomePageView>("Discovery");
  const toggleHomePageView = () => {
    setHomePageView(homepageView === "Discovery" ? "Dashboard" : "Discovery");
  };
  return (
    <TenantContext.Provider
      value={{
        id: tenant?.tenantId ?? slug,
        name: tenant?.tenantName ?? "",
        slug,
        description: tenant?.description ?? "",
        homepageView,
        toggleHomePageView,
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
