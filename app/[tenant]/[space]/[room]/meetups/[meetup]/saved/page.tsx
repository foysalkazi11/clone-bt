"use client";
import SavedPage from "@atomic/pages/saved/page";
import React from "react";
import { useParams } from "next/navigation";

const Saved = () => {
  const params = useParams() as Params;
  return <SavedPage {...params} />;
};

export default Saved;
