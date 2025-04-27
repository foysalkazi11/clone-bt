"use client";
import { usePanel } from "context/Panel.context";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

const ToolboxLayout = ({ children }: { children: React.ReactNode }) => {
  const panel = usePanel();
  const pathname = usePathname();
  useEffect(() => {
    if (pathname.includes("toolbox")) {
      panel.closePanel("left");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  return children;
};

export default ToolboxLayout;
