import React, { ChangeEvent, useEffect, useRef } from "react";
import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFile, faFilePlus } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadFile } from "utils/image/uploadFile";
import axios from "axios";
import Tippy from "library/tippy";
import { ContentMedia } from "@atomic/molecules/Docviewer/Viewer.component";

export interface FileState {
  id: string;
  loading?: boolean;
  type: string;
  name: string;
  url: string;
  size?: number;
  uploadUrl: string;
  thumbnail?: string;
}

interface FileToolProps {
  setContents: Dispatch<ContentMedia[]>;
}

const FileTool = (props: FileToolProps) => {
  const { setContents } = props;

  const fileRef = useRef<HTMLInputElement | null>(null);
  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileId = Date.now() + i + file.name;
      const data = await uploadFile({ file: files[i], request_id: fileId });
      // setFiles((prev) => [
      //   ...prev,
      //   {
      //     id: fileId,
      //     name: file.name,
      //     type: file.name.split(".").pop() ?? "",
      //     size: file.size,
      //     url: "",
      //     uploadUrl: "",
      //     loading: true,
      //     thumbnail: "",
      //   },
      // ]);
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <Tippy content="Files">
      <div className={styles.upload}>
        <label htmlFor="file-upload" className={getBtnClass()}>
          <Icon icon={faFilePlus} size={13} />
        </label>
        <input
          ref={fileRef}
          type="file"
          id="file-upload"
          multiple
          onChange={onUpload}
        />
      </div>
    </Tippy>
  );
};

export default FileTool;
