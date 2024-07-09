import React, { ChangeEvent, useEffect, useRef } from "react";
import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFile, faFilePlus } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadFile } from "utils/image/uploadFile";
import axios from "axios";
import Tippy from "library/tippy";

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
  setFiles: Dispatch<FileState[]>;
}

const FileTool = (props: FileToolProps) => {
  const { setFiles } = props;

  useEffect(() => {
    axios.interceptors.response.use((response) => {
      const isGetReq = response.request.responseURL.includes(
        process.env.NEXT_PUBLIC_FILE_UPLOAD_API,
      );
      if (isGetReq) {
        setFiles((files) =>
          files.map((file) => {
            if (response.data.request_id === file.id) {
              return {
                ...file,
                url: response.data.filePath,
                uploadUrl: response.data.uploadUrl,
                thumbnail: response.data.thumbnail,
              };
            }
            return file;
          }),
        );
      } else {
        setFiles((files) =>
          files.map((file) => {
            if (response.request.responseURL === file.uploadUrl) {
              return {
                ...file,
                loading: false,
              };
            }
            return file;
          }),
        );
      }
      return response;
    });
  }, [setFiles]);

  const fileRef = useRef<HTMLInputElement | null>(null);
  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fileId = Date.now() + i + file.name;
      uploadFile({ file: files[i], request_id: fileId });
      setFiles((prev) => [
        ...prev,
        {
          id: fileId,
          name: file.name,
          type: file.name.split(".").pop() ?? "",
          size: file.size,
          url: "",
          uploadUrl: "",
          loading: true,
          thumbnail: "",
        },
      ]);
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
