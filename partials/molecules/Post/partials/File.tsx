import { FileState } from "@atomic/molecules/Editor/Message/partials/File";
import React from "react";

import styles from "../Post.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

export type TFile = Message["files"][number];
interface FileProps {
  files: TFile[];
  onShowFile: (file: TFile) => void;
}
const Files = (props: FileProps) => {
  const { onShowFile, files } = props;
  return (
    <div className={styles.image_list}>
      {files?.map((file, idx) => (
        <button key={idx} className={styles.files} onClick={() => onShowFile(file)}>
          <img src="/icons/pdf.png" alt="" />
          <div>
            <h4>{file.name} </h4>
            <p>{file.type.toUpperCase()}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default Files;
