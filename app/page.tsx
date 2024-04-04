"use client";
import dynamic from "next/dynamic";
import React from "react";

const DisplayPDF = dynamic(() => import("../partials/molecules/Docviewer/Docviewer.component"), {
  ssr: false,
});

const LandingPage = () => {
  return (
    <div>
      {/* <DisplayPDF /> */}
      Blending
    </div>
  );
};

export default LandingPage;
