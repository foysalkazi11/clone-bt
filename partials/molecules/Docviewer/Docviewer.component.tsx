"use client";
import React from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

const Docviewer = () => {
  const docs = [
    {
      uri: "https://bigtopa-bucket.s3.amazonaws.com/files/luz7ey5k4e0cf5f7_100424%20Mid%20RangePremium%20Custom%20Spreadsheet.pdf",
    },
  ];
  return (
    <DocViewer
      documents={docs}
      activeDocument={docs[0]}
      initialActiveDocument={docs[0]}
      pluginRenderers={DocViewerRenderers}
      config={{
        header: {
          disableHeader: false,
          disableFileName: false,
          retainURLParams: false,
        },
      }}
    />
  );
};

export default Docviewer;
