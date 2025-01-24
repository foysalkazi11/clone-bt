import { ReactFlowProvider } from "@xyflow/react";
import React from "react";

const MapTemplate = ({ children }: { children: React.ReactNode }) => {
  return <ReactFlowProvider>{children}</ReactFlowProvider>;
};

export default MapTemplate;
