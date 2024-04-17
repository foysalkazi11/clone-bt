"use client";
import React from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";

interface DocviewerProps {
  docs: { uri: string }[];
}
const Docviewer = (props: DocviewerProps) => {
  const { docs } = props;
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
        // pdfVerticalScrollByDefault: true,
      }}
    />
  );
};

export default Docviewer;
