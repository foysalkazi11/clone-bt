"use client";
import React from "react";
import { NotionRenderer } from "react-notion-x";

const Preview = ({ recordMap }: { recordMap: any }) => {
  if (!recordMap) return <h2>Fetching...</h2>;
  console.log(recordMap);
  return (
    <NotionRenderer recordMap={recordMap} fullPage={true} darkMode={false} />
  );
};

export default Preview;
