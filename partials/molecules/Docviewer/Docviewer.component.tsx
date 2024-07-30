/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { Fragment, useMemo } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faArrowDownToLine,
  faEllipsisV,
  faShareNodes,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";

import styles from "./Docviewer.module.scss";
import { TFile } from "../Post/partials/File";
import Link from "next/link";
import getFileExtension from "utils/string/getFileExtension";

export type DocsType = { uri: string; name: string; type: string };
interface DocviewerProps {
  file: TFile | null;
  onHide: () => void;
}
const Docviewer = (props: DocviewerProps) => {
  const { file, onHide } = props;
  if (!file || file == null) return;

  const type = useMemo(() => {
    const fileExtension = getFileExtension(file.url);
    if (fileExtension === "mp4") {
      return "video";
    } else if (fileExtension === "mp3") {
      return "audio";
    } else {
      return "document";
    }
  }, [file.url]);

  if (type === "audio") {
    return (
      <audio controls>
        <source src={file.url} type="audio/ogg" />
        <source src={file.url} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    );
  }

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
      {type === "document" && (
        <iframe
          className={styles.file__frame}
          src={`https://docs.google.com/gview?url=${encodeURI(file.url)}&embedded=true`}
        />
      )}
      {type === "video" && (
        <video
          controls
          className={styles.file__frame}
          autoPlay={false}
          src={file.url}
        />
      )}
    </Fragment>
  );
};

export default Docviewer;
