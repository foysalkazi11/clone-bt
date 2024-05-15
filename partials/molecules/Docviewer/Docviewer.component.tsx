"use client";
import React from "react";
import DocViewer, { DocViewerRenderers, IHeaderOverride } from "@cyntler/react-doc-viewer";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faArrowDownToLine, faEllipsisV, faShareNodes, faTimes } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";

import styles from "./Docviewer.module.scss";

export type DocsType = { uri: string; name: string; type: string };
interface DocviewerProps {
  docs: DocsType[];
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
          overrideComponent: Header,
          // disableHeader: false,
          // disableFileName: false,
          // retainURLParams: false,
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

interface CurrentDocument {
  fileData: string;
  fileType: string;
  name: string;
  type: string;
  uri: string;
}
const Header: IHeaderOverride = (state, previousDocument, nextDocument) => {
  if (!state.currentDocument || state.config?.header?.disableFileName) {
    return null;
  }
  console.log(state);

  const document = state.currentDocument as CurrentDocument;
  return (
    <>
      <header className={styles.header}>
        <IconButton icon={faTimes} variant="outline" />
        <h3>
          <Icon size={20} className="mr-10">
            {FILE_TYPE_ICONS[document.type] ?? "unknown"}
          </Icon>
          {document.name}
        </h3>
        <span>
          <IconButton icon={faShareNodes} />
          <IconButton icon={faArrowDownToLine} />
          <IconButton icon={faEllipsisV} />
        </span>
      </header>
      {/* <div>{state.currentDocument.uri || ""}</div>
      <div>
        <button onClick={previousDocument} disabled={state.currentFileNo === 0}>
          Previous Document
        </button>
        <button onClick={nextDocument} disabled={state.currentFileNo >= state.documents.length - 1}>
          Next Document
        </button>
      </div> */}
    </>
  );
};

export default Docviewer;
