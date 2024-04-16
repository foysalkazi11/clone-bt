import React, { ChangeEvent, useEffect, useRef } from "react";
import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFile, faFilePlus } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadFile } from "utils/image/uploadFile";
import axios from "axios";

export interface FileState {
  id: string;
  loading?: boolean;
  type: string;
  name: string;
  url: string;
  size: number;
}

interface FileToolProps {
  setFiles: Dispatch<FileState[]>;
}

const FileTool = (props: FileToolProps) => {
  const { setFiles } = props;

  useEffect(() => {
    axios.interceptors.response.use((response) => {
      if (response.data !== "") {
        console.log(response, response.request.responseURL);
        setFiles((files) =>
          files.map((file) => {
            if (response.request.responseURL.includes(file.name)) {
              return {
                ...file,
                url: response.data.filePath,
              };
            }
            return file;
          }),
        );
      } else {
        console.log("Uploaded", response, response.request.responseURL);

        setFiles((files) =>
          files.map((file) => {
            if (response.request.responseURL.includes(file.name)) {
              return {
                ...file,
                loading: false,
                url: "",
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
      setFiles((prev) => [
        ...prev,
        {
          loading: true,
          id: file.name + i + Date.now(),
          name: file.name,
          type: file.name.split(".").pop() ?? "",
          size: file.size,
          url: "",
        },
      ]);
    }
    for (let i = 0; i < files.length; i++) {
      uploadFile(files[i]);
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className={styles.upload}>
      <label htmlFor="file-upload" className={getBtnClass()}>
        <Icon icon={faFilePlus} size={13} />
      </label>
      <input ref={fileRef} type="file" id="file-upload" multiple onChange={onUpload} />
    </div>
  );
};

export default FileTool;
