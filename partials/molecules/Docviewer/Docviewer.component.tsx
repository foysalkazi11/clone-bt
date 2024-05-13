"use client";
import React from "react";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

interface DocviewerProps {
  docs: { uri: string }[];
}
const Docviewer = (props: DocviewerProps) => {
  const { docs } = props;
  const isMobile = useMediaQuery("md");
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
        pdfZoom: {
          defaultZoom: 1, // 1 as default,
          zoomJump: 0.1, // 0.1 as default,
        },
        pdfVerticalScrollByDefault: true,
      }}
    />
  );
};

export default Docviewer;
