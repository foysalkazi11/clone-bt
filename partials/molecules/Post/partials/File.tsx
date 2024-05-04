import React from "react";

import styles from "../Post.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";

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
          <Icon>{FILE_TYPE_ICONS[file.type] ?? "unknown"}</Icon>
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
