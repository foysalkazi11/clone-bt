"use client";
import React, { Fragment } from "react";
import DocViewer, { DocViewerRenderers, IHeaderOverride } from "@cyntler/react-doc-viewer";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faArrowDownToLine, faEllipsisV, faShareNodes, faTimes } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";

import styles from "./Docviewer.module.scss";
import { TFile } from "../Post/partials/File";
import Link from "next/link";

export type DocsType = { uri: string; name: string; type: string };
interface DocviewerProps {
  file: TFile | null;
  onHide: () => void;
}
const Docviewer = (props: DocviewerProps) => {
  const { file, onHide } = props;
  if (!file) return;
  return (
    <Fragment>
      <header className={styles.file__header}>
        <IconButton icon={faTimes} variant="outline" onClick={onHide} />
        <h3>
          <Icon size={20} className="mr-10">
            {FILE_TYPE_ICONS[file.type] ?? "unknown"}
          </Icon>
          {file.name}
        </h3>
        <span>
          <IconButton
            icon={faShareNodes}
            onClick={() => {
              navigator.share({
                text: file.url,
              });
            }}
          />
          <Link href={file.url} download>
            <IconButton icon={faArrowDownToLine} />
          </Link>
          <IconButton icon={faEllipsisV} />
        </span>
      </header>
      <iframe
        className={styles.file__frame}
        // frameBorder={"0"}
        src={file !== null ? `https://docs.google.com/gview?url=${encodeURI(file.url)}&embedded=true` : ""}
      />
    </Fragment>
  );
};

export default Docviewer;
