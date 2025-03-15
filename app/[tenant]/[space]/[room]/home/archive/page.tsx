"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import MediaDetails from "@atomic/pages/archive/details/page";
import ArchiveFilters from "@atomic/pages/archive/archiveFilter/ArchiveFilters.component";

const HomeArchive = (props: PageProps) => {
  const searchparams = useSearchParams();
  const panelType = searchparams.get("panel");
  if (panelType === "comments") return <MediaDetails {...props} />;
  return <ArchiveFilters />;
};

export default HomeArchive;
