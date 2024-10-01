"use client";
import { useTenant } from "context/Tenant.context";
import React from "react";

const TenantName = () => {
  const { name } = useTenant();
  return <h2>{name}</h2>;
};

export default TenantName;
