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

export type DocsType = { uri: string; name: string; type: string };
interface DocviewerProps {
  file: TFile | null;
  onHide: () => void;
}
const Docviewer = (props: DocviewerProps) => {
  const { file, onHide } = props;

  if (!file || file == null) return;

  const type = useMemo(() => {
    if (file.type === "mp4") {
      return "video";
    } else if (file.type === "mp3") {
      return "audio";
    } else {
      return "document";
    }
  }, [file.type]);

  console.log(file.type);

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
      {type === "audio" && (
        <div>
          {/* <img
            src="/background/Apps-Player-Audio-icon.png"
            alt="Audio Player Background"
          /> */}
          <audio className={styles.file__frame} controls src={file.url} />
        </div>
      )}
      {type === "video" && (
        <video
          controls
          className={styles.file__frame}
          autoPlay={false}
          src={"/856787-hd_1920_1080_30fps.mp4"}
        />
      )}
    </Fragment>
  );
};

export default Docviewer;
