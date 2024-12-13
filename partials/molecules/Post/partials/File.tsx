import React from "react";

import styles from "../Post.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";
import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";

export type TFile = {
  __typename?: "FileType" | undefined;
  name?: string | null | undefined;
  type: string;
  url: string;
};
interface FileProps {
  files: TFile[];
  onModal: EModal;
}
const Files = (props: FileProps) => {
  const { onModal, files } = props;
  return (
    <div className={styles.image_list}>
      {files?.map((file, idx) => (
        <button
          key={idx}
          className={styles.files}
          //@ts-ignore
          onClick={() => onModal({ file })}
        >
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
