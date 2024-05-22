"use client";
import React, { createContext, useContext } from "react";
import Loader from "@atomic/atoms/Loader/Loader.component";
import { useQuery } from "@apollo/client";
import { GET_TENANT_INFO } from "@graphql/tenant.graphql";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";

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
  children: React.ReactNode;
}

const TenantProvider: React.FC<TenantProviderProps> = (props) => {
  const { slug, children } = props;
  const { data, loading } = useQuery(GET_TENANT_INFO, {
    variables: {
      tenantId: slug,
    },
  });
  const tenant = data?.getATenantByTenantIdGlobal;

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
      {/* {loading ? <Loader /> : children} */}
    </TenantContext.Provider>
  );
};

export default TenantProvider;

export const useTenant = () => {
  return useContext(TenantContext);
};
