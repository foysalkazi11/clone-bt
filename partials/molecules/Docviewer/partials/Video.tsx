import React from "react";
import styles from "../Viewer.module.scss";
import { TFile } from "@atomic/molecules/Post/partials/File";

const Video = ({ file }: { file: TFile | null }) => {
  if (!file || file == null) return;

  return (
    <video
      controls
      className={styles.file__frame}
      autoPlay={false}
      src={file.url}
    />
  );
};

export default Video;
