import { TFile } from "@atomic/molecules/Post/partials/File";
import React from "react";
import styles from "../Viewer.module.scss";

const Document = ({ file }: { file: TFile }) => (
  <iframe
    className={styles.document}
    src={`https://docs.google.com/gview?url=${encodeURI(file.url || "")}&embedded=true`}
  />
);

export default Document;
