"use client";
import React from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

const Docviewer = () => {
  const docs = [
    // // activeDocument={docs[0]}
    // // initialActiveDocument={docs[1]}
    { uri: "https://bigtopa-bucket.s3.amazonaws.com/static/htmlcheatsheet.pdf" },
    // { uri: pdf }, // Remote file
    // // { uri: require("./example-files/pdf.pdf") }, // Local File
  ];
  return (
    <DocViewer
      documents={docs}
      activeDocument={docs[0]}
      initialActiveDocument={docs[0]}
      pluginRenderers={DocViewerRenderers}
    />
  );
};

export default Docviewer;
