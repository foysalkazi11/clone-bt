import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";
import React, { useEffect, useState } from "react";
import { DropEvent, FileRejection, useDropzone } from "react-dropzone";
import { uploadFile } from "utils/image/uploadFile";
import styles from "./FileUpload.module.scss";
import { faCheckCircle } from "@fortawesome/pro-solid-svg-icons";
import { faCloudArrowUp } from "@fortawesome/pro-light-svg-icons";
import { uploadImage } from "utils/image/uploadImage";

export type TFileInfo = {
  uploadProgress: number;
  id: string;
  url: string;
  hash: string;
  file: File;
  isUpdatedBacked: boolean;
};
type FileUploadProps = {
  imageUploadFolder?: string;
  onFileUploadToBacked?: (file: TFileInfo[]) => Promise<void>;
};
const FileUpload = ({
  imageUploadFolder = "",
  onFileUploadToBacked = async () => {},
}: FileUploadProps) => {
  const [uploadedFiles, setUploadedFiles] = useState<TFileInfo[]>([]);

  const updateUploadedFiles = (
    id: string,
    updateObj: { url: string; hash?: string },
  ) => {
    setUploadedFiles((prev) =>
      prev.map((file) => (file.id === id ? { ...file, ...updateObj } : file)),
    );
  };

  const onUpload = async (files: TFileInfo[]) => {
    if (!files) return;
    let localFiles: TFileInfo[] = [...files];

    const updateLocalFiles = (
      id: string,
      updateObj: { url: string; hash?: string; uploadProgress: number },
    ) => {
      localFiles = localFiles.map((file) =>
        file.id === id ? { ...file, ...updateObj } : file,
      );
    };
    try {
      // upload to aws storage
      for (let i = 0; i < files.length; i++) {
        const singleFile = files[i];
        const file = singleFile.file;
        const fileId = singleFile.id;
        const type = file.type;
        if (!singleFile.url) {
          if (type.includes("image")) {
            const response = await uploadImage({
              file,
              folderName: imageUploadFolder,
              request_id: fileId,
              onUploadProgress: (arg) => onUploadProgress(arg, fileId),
            });
            const { blurhash_code, file_url } = response.data.data;
            updateUploadedFiles(fileId, {
              url: file_url,
              hash: blurhash_code,
            });
            updateLocalFiles(fileId, {
              url: file_url,
              hash: blurhash_code,
              uploadProgress: 100,
            });
          } else {
            const url = await uploadFile({
              file,
              request_id: fileId,
              onUploadProgress: (arg) => onUploadProgress(arg, fileId),
            });
            updateUploadedFiles(fileId, { url: url });
            updateLocalFiles(fileId, { url: url, uploadProgress: 100 });
          }
        }
      }
      await onFileUploadToBacked(
        localFiles.filter((file) => !file.isUpdatedBacked && file.url),
      );
      setUploadedFiles(
        localFiles.map((file) => ({ ...file, isUpdatedBacked: true })),
      );

      // upload to backend
    } catch (error) {}
  };
  const onDrop = <T extends File>(
    acceptedFiles: T[],
    fileRejections: FileRejection[],
    event: DropEvent,
  ) => {
    if (fileRejections.length > 0) {
      return;
    }
    if (acceptedFiles && acceptedFiles.length > 0) {
      let newFiles: TFileInfo[] = acceptedFiles?.map((file, i) => ({
        uploadProgress: 0,
        url: "",
        hash: "",
        id: Date.now() + i + file.name,
        file,
        isUpdatedBacked: false,
      }));
      if (uploadedFiles.length) {
        newFiles = [...uploadedFiles, ...newFiles];
      }
      setUploadedFiles(newFiles);
      onUpload(newFiles);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true,
  });

  const onUploadProgress = (progressEvent: any, id: string) => {
    const { loaded, total } = progressEvent;
    let percent = Math.floor((loaded * 100) / total);
    setUploadedFiles((prev) =>
      prev.map((file) =>
        file.id === id ? { ...file, uploadProgress: percent } : file,
      ),
    );
  };

  useEffect(() => {
    console.log({ uploadedFiles });
  }, [uploadedFiles]);

  return (
    <div>
      <div {...getRootProps()} className={styles.fileUploadContainer}>
        <Icon size={50} icon={faCloudArrowUp} color="secondary" />
        <input {...getInputProps()} />
        <p className={styles.fileUploadContainer__uploadText}>
          Drag and drop files here or click to browse.
        </p>
      </div>

      <ul className={styles.filesSummeryContainer}>
        {uploadedFiles.map((file) => {
          return <FileSummery key={file.file.name} singleFile={file} />;
        })}
      </ul>
    </div>
  );
};

const FileSummery = ({ singleFile }: { singleFile: TFileInfo }) => {
  const { uploadProgress, file } = singleFile;
  return (
    <li className={styles.filesSummeryContainer__singleFile}>
      <Icon size={34}>
        {FILE_TYPE_ICONS[file.name.split(".").pop() ?? ""] || "gallery"}
      </Icon>
      <div className={styles.filesSummeryContainer__singleFileContent}>
        <div className={styles.filesSummeryContainer__singleFileHeader}>
          <p className={styles.filesSummeryContainer__singleFileName}>
            {file.name}
          </p>
          <Icon
            size={12}
            icon={faCheckCircle}
            color={uploadProgress === 100 ? "#28c397" : "#D1CECE"}
          />
        </div>
        <ProgressBer uploadProgress={uploadProgress} />
      </div>
    </li>
  );
};

const ProgressBer = ({ uploadProgress = 0 }) => {
  return (
    <div className={styles.progressBarContainer}>
      <div
        className={styles.progressBarContainer__progressBar}
        style={{ width: `${uploadProgress}%` }}
      ></div>
    </div>
  );
};

export default FileUpload;
