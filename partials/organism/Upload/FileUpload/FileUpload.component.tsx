import React, { useEffect, useState } from "react";
import { DropzoneOptions, useDropzone } from "react-dropzone";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";
import { uploadFile } from "utils/image/uploadFile";
import { uploadImage } from "utils/image/uploadImage";
import { faCheckCircle } from "@fortawesome/pro-solid-svg-icons";
import { faCloudArrowUp } from "@fortawesome/pro-light-svg-icons";
import styles from "./FileUpload.module.scss";

export type TFileInfo = {
  uploadProgress: number;
  id: string;
  url: string;
  thumbnail: string;
  downloadPath: string;
  hash: string;
  file: File;
  isUpdatedBacked: boolean;
  size?: number;
  duration?: number;
};

type FileUploadProps = {
  imageUploadFolder: string;
  onFileUploadToBacked: (file: TFileInfo[]) => Promise<void>;
  uploadedFiles: TFileInfo[];
  setUploadedFiles?: React.Dispatch<React.SetStateAction<TFileInfo[]>>;
  uploadBoxStyle?: React.CSSProperties;
  dropzoneOptions?: DropzoneOptions;
};

const FileUpload = ({
  imageUploadFolder = "",
  onFileUploadToBacked = async () => {},
  uploadedFiles = [],
  setUploadedFiles = () => {},
  uploadBoxStyle = {},
  dropzoneOptions = {},
}: FileUploadProps) => {
  // const [uploadedFiles, setUploadedFiles] = useState<TFileInfo[]>([]);

  const updateUploadedFiles = (
    id: string,
    updateObj: {
      url: string;
      thumbnail: string;
      downloadPath: string;
      hash?: string;
    },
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
      updateObj: {
        url: string;
        thumbnail: string;
        downloadPath: string;
        uploadProgress: number;
        hash?: string;
      },
    ) => {
      localFiles = localFiles.map((file) =>
        file.id === id ? { ...file, ...updateObj } : file,
      );
    };

    try {
      for (let file of files) {
        const { id, file: fileObj, url } = file;
        const { type } = fileObj;

        if (!url) {
          if (type.includes("image")) {
            const response = await uploadImage({
              file: fileObj,
              folderName: imageUploadFolder,
              request_id: id,
              onUploadProgress: (arg) => onUploadProgress(arg, id),
            });

            const { blurhash_code, file_url } = response.data.data;
            updateUploadedFiles(id, {
              url: file_url,
              hash: blurhash_code,
              thumbnail: "",
              downloadPath: "",
            });
            updateLocalFiles(id, {
              url: file_url,
              hash: blurhash_code,
              uploadProgress: 100,
              thumbnail: "",
              downloadPath: "",
            });
          } else {
            const { url, thumbnail, downloadPath } = await uploadFile({
              file: fileObj,
              onUploadProgress: (arg) => onUploadProgress(arg, id),
            });
            updateUploadedFiles(id, { url, thumbnail, downloadPath });
            updateLocalFiles(id, {
              url,
              thumbnail,
              downloadPath,
              uploadProgress: 100,
            });
          }
        }
      }

      await onFileUploadToBacked(localFiles.filter((file) => file.url));
      setUploadedFiles((pre) =>
        pre.map((file) => ({ ...file, isUpdatedBacked: true })),
      );
    } catch (error) {
      console.error("Error uploading files:", error);
    }
  };

  const onDrop = (acceptedFiles: File[], fileRejections: any[]) => {
    if (fileRejections.length > 0) return;

    if (acceptedFiles.length > 0) {
      const newFiles: TFileInfo[] = acceptedFiles.map((file, i) => {
        let item = {
          uploadProgress: 0,
          url: "",
          hash: "",
          thumbnail: "",
          downloadPath: "",
          id: `${Date.now()}-${i}-${file.name}`,
          file,
          isUpdatedBacked: false,
          size: file.size, //`File size bytes`
          duration: 0, // in seconds
        };

        const fileType = file.type;
        if (fileType.startsWith("audio") || fileType.startsWith("video")) {
          const elementType = fileType.startsWith("audio") ? "audio" : "video";
          let dataURL = URL.createObjectURL(file);
          let el = document.createElement(elementType);
          el.src = dataURL;
          el.onloadedmetadata = () => {
            item.duration = el.duration;
          };
        }

        return item;
      });

      setUploadedFiles((prev) => [...newFiles, ...prev]);
      onUpload(newFiles);
    }
  };

  const { getRootProps, getInputProps, open } = useDropzone({
    onDrop,
    noClick: true,
    noKeyboard: true,
    ...dropzoneOptions,
  });

  const onUploadProgress = (progressEvent: any, id: string) => {
    const { loaded, total } = progressEvent;
    const percent = Math.floor((loaded * 100) / total);
    setUploadedFiles((prev) =>
      prev.map((file) =>
        file.id === id ? { ...file, uploadProgress: percent } : file,
      ),
    );
  };

  // useEffect(() => {
  //   console.log({ uploadedFiles });
  // }, [uploadedFiles]);

  return (
    <div>
      <div
        {...getRootProps()}
        className={styles.fileUploadContainer}
        style={uploadBoxStyle}
        // onClick={open}
      >
        <Icon size={50} icon={faCloudArrowUp} color="var(--secondary)" />
        <input {...getInputProps()} />
        <p className={styles.fileUploadContainer__uploadText}>
          Drag and drop files here or click to{" "}
          <span
            className={styles.fileUploadContainer__browseText}
            onClick={open}
          >
            browse
          </span>
          .
        </p>
      </div>
      {uploadedFiles?.length ? (
        <ul className={styles.filesSummeryContainer}>
          {uploadedFiles.map((file) => (
            <FileSummery key={file.id} singleFile={file} />
          ))}
        </ul>
      ) : null}
    </div>
  );
};

const FileSummery = ({ singleFile }: { singleFile: TFileInfo }) => {
  const { uploadProgress, file } = singleFile;
  const fileType = file.name.split(".").pop() ?? "";
  const fileTypeIcon = file.type.startsWith("image")
    ? "gallery"
    : FILE_TYPE_ICONS[fileType] || "unknown";

  return (
    <li className={styles.filesSummeryContainer__singleFile}>
      <Icon size={34}>{`/icons/${fileTypeIcon}.svg`}</Icon>
      <div className={styles.filesSummeryContainer__singleFileContent}>
        <div className={styles.filesSummeryContainer__singleFileHeader}>
          <p className={styles.filesSummeryContainer__singleFileName}>
            {file.name}
          </p>
          <Icon
            size={12}
            icon={faCheckCircle}
            color={
              uploadProgress === 100 ? "var(--secondary)" : "var(--foreground)"
            }
          />
        </div>
        <ProgressBar uploadProgress={uploadProgress} />
      </div>
    </li>
  );
};

const ProgressBar = ({ uploadProgress = 0 }) => (
  <div className={styles.progressBarContainer}>
    <div
      className={styles.progressBarContainer__progressBar}
      style={{ width: `${uploadProgress}%` }}
    ></div>
  </div>
);

export default FileUpload;
