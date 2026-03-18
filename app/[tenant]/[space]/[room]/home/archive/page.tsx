"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import MediaDetails from "@atomic/pages/archive/details/page";
import ArchiveDiscovery from "@atomic/pages/shelves/partials/Filter";

const HomeArchive = () => {
  const searchparams = useSearchParams();
  const panelType = searchparams.get("panel");
  if (panelType === "comments") return <MediaDetails />;
  return <ArchiveDiscovery />;
};

export default HomeArchive;
