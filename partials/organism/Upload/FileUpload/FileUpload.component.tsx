import React, { useEffect, useState } from "react";
import { DropzoneOptions, useDropzone } from "react-dropzone";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FILE_TYPE_ICONS } from "data/icons";
import { uploadFile } from "utils/image/uploadFile";
import { uploadImage } from "utils/image/uploadImage";
import { faCheckCircle, faPlus } from "@fortawesome/pro-solid-svg-icons";
import {
  faCloudArrowUp,
  faPen,
  faTag,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import styles from "./FileUpload.module.scss";
import {
  EditMediaFileInput,
  MediaVersion,
  RemoveMultipleVersionsFromShelfInput,
} from "@type/graphql";
import AddTags from "../partials/AddTags.component";
import UpdateMediaInfo from "../partials/UpdateMediaInfo.component";
import {
  useToRemoveMultipleMediaData,
  useToUpdateMultipleMediaData,
} from "../partials/useToUpdateMediaData";
import CheckboxTwo from "@atomic/atoms/Forms/checkbox/CheckBoxTwo.component";
import SelectedActionsBar from "../partials/SelectedActionsBar.component";
import Tag from "@atomic/atoms/Tag/Tag.component";
import { useParams } from "next/navigation";
import useToUpdateMediaData from "hooks/api/useToUpdateMediaData";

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
  name?: string;
  description?: string;
  tags?: string[];
  _id?: string;
};

export type FileUploadProps = {
  imageUploadFolder: string;
  onFileUploadToBacked: (file: TFileInfo[]) => Promise<any>;
  uploadedFiles: TFileInfo[];
  setUploadedFiles?: React.Dispatch<React.SetStateAction<TFileInfo[]>>;
  uploadBoxStyle?: React.CSSProperties;
  dropzoneOptions?: DropzoneOptions;
  showMediaUpdateActionBtns?: boolean;
};

const FileUpload = ({
  imageUploadFolder = "",
  onFileUploadToBacked = async () => {},
  uploadedFiles = [],
  setUploadedFiles = () => {},
  uploadBoxStyle = {},
  dropzoneOptions = {},
  showMediaUpdateActionBtns = false,
}: FileUploadProps) => {
  // const [uploadedFiles, setUploadedFiles] = useState<TFileInfo[]>([]);
  const { onMediaUpdate, loading } = useToUpdateMediaData();
  const [selectedFile, setSelectedFile] = useState<TFileInfo[]>([]);
  const [addTagsToSelected, setAddTagsToSelected] = useState(false);
  const { onMultipleMediaUpdate } = useToUpdateMultipleMediaData();
  const { onMultipleMediaRemove } = useToRemoveMultipleMediaData();
  const params = useParams();

  const updateUploadedFiles = (
    id: string,
    updateObj: {
      url?: string;
      thumbnail?: string;
      downloadPath?: string;
      hash?: string;
      name?: string;
      description?: string;
      tags?: string[];
      _id?: string;
      isUpdatedBacked?: true;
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
        url?: string;
        thumbnail?: string;
        downloadPath?: string;
        uploadProgress?: number;
        hash?: string;
        name?: string;
        description?: string;
        tags?: string[];
        _id?: string;
      },
    ) => {
      localFiles = localFiles.map((file) =>
        file.id === id ? { ...file, ...updateObj } : file,
      );
    };

    const updateMediaAfterBackendUpdate = (
      mediaVersion: MediaVersion,
      fileId: string,
    ) => {
      updateLocalFiles(fileId, {
        _id: mediaVersion._id,
        name: mediaVersion?.mediaInfo?.name,
        description: mediaVersion?.mediaInfo?.description || "",
      });
      updateUploadedFiles(fileId, {
        // url: fileToUpdate.url,
        // thumbnail: fileToUpdate.thumbnail,
        // downloadPath: fileToUpdate.downloadPath,
        _id: mediaVersion._id,
        name: mediaVersion?.mediaInfo?.name,
        description: mediaVersion?.mediaInfo?.description || "",
        isUpdatedBacked: true,
      });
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
            updateLocalFiles(id, {
              url: file_url,
              hash: blurhash_code,
              uploadProgress: 100,
              thumbnail: "",
              downloadPath: "",
            });
            updateUploadedFiles(id, {
              url: file_url,
              hash: blurhash_code,
              thumbnail: "",
              downloadPath: "",
            });

            let responseBackend: Array<MediaVersion> =
              await onFileUploadToBacked(
                localFiles.filter((file) => file.id === id),
              );
            if (responseBackend && responseBackend.length > 0) {
              updateMediaAfterBackendUpdate(responseBackend?.[0], id);
            }
          } else {
            const response = await uploadFile({
              file: fileObj,
              onUploadProgress: (arg) => onUploadProgress(arg, id),
            });

            const { url, thumbnail, downloadPath } = response;
            updateUploadedFiles(id, { url, thumbnail, downloadPath });
            updateLocalFiles(id, {
              url,
              thumbnail,
              downloadPath,
              uploadProgress: 100,
            });

            let responseBackend: Array<MediaVersion> =
              await onFileUploadToBacked(
                localFiles.filter((file) => file.id === id),
              );
            if (responseBackend && responseBackend.length > 0) {
              updateMediaAfterBackendUpdate(responseBackend?.[0], id);
            }
          }
        }
      }

      // const response: Array<MediaVersion> = await onFileUploadToBacked(
      //   localFiles.filter((file) => file.url),
      // );
      // console.log({ onFileUploadToBacked: response });

      // // Update local files with backend IDs
      // if (response && response.length > 0) {
      //   response.forEach((mediaVersion) => {
      //     const matchingFile = localFiles.find(
      //       (file) =>
      //         file.url === mediaVersion.mediaInfo?.url ||
      //         mediaVersion.mediaInfo?.image,
      //     );
      //     if (matchingFile) {
      //       const fileToUpdate = localFiles.find(
      //         (f) => f.id === matchingFile.id,
      //       );
      //       if (fileToUpdate) {
      //         updateLocalFiles(matchingFile.id, {
      //           ...fileToUpdate,
      //           _id: mediaVersion._id,
      //           name: mediaVersion?.mediaInfo?.name,
      //           description: mediaVersion?.mediaInfo?.description || "",
      //         });
      //         updateUploadedFiles(matchingFile.id, {
      //           // url: fileToUpdate.url,
      //           // thumbnail: fileToUpdate.thumbnail,
      //           // downloadPath: fileToUpdate.downloadPath,
      //           _id: mediaVersion._id,
      //           name: mediaVersion?.mediaInfo?.name,
      //           description: mediaVersion?.mediaInfo?.description || "",
      //         });
      //       }
      //     }
      //   });
      // }

      // setUploadedFiles((pre) =>
      //   pre.map((file) => ({ ...file, isUpdatedBacked: true })),
      // );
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
  useEffect(() => {
    if (selectedFile.length === 0) {
      setAddTagsToSelected(false);
    }
  }, [selectedFile.length]);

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
        </p>
      </div>
      {selectedFile?.length ? (
        <SelectedActionsBar
          selectedCount={selectedFile?.length}
          onAddTag={() => {
            setAddTagsToSelected((pre) => !pre);
          }}
          onDelete={async () => {
            const selectedFileId = selectedFile?.map((file) => file?._id);
            setUploadedFiles((pre) =>
              pre?.filter((file) => !selectedFileId.includes(file?._id)),
            );
            try {
              await onMultipleMediaRemove({
                mediaVersionIds: selectedFile.map((file) => file._id || ""),
                shelfVersionId: (params?.archiveId as string) || "",
              });
            } catch (error) {
              console.log(error);
            }

            setSelectedFile([]);
          }}
          className="mt-4"
        />
      ) : null}
      {addTagsToSelected && (
        <AddTags
          onTagsChange={async (tags) => {
            const selectedFileId = selectedFile?.map((file) => file?._id);
            setUploadedFiles((pre) =>
              pre?.map((file) =>
                selectedFileId.includes(file?._id)
                  ? { ...file, tags: [...(file?.tags || []), ...tags] }
                  : file,
              ),
            );
            try {
              await onMultipleMediaUpdate(
                uploadedFiles?.map((file) => ({
                  editId: file?._id || "",
                  editableObject: {
                    tags: [...(file?.tags || []), ...tags],
                  },
                })),
              );
            } catch (error) {
              console.log(error);
            }
          }}
        />
      )}
      {/* {uploadedFiles?.length ? (
        <ul className={styles.filesSummeryContainer}>
          {uploadedFiles?.map((file) => (
            <FileSummery
              key={file.id}
              singleFile={file}
              updateUploadedFiles={updateUploadedFiles}
              showMediaUpdateActionBtns={showMediaUpdateActionBtns}
              onMediaUpdate={onMediaUpdate}
              setSelectedFile={setSelectedFile}
              showTagsOnly={
                addTagsToSelected
                  ? selectedFile?.map((files) => files?._id).includes(file?._id)
                  : false
              }
            />
          ))}
        </ul>
      ) : null} */}
    </div>
  );
};

export type FileSummeryProps = {
  singleFile: TFileInfo;
  updateUploadedFiles: (
    id: string,
    updateObj: {
      url?: string;
      thumbnail?: string;
      downloadPath?: string;
      hash?: string;
      name?: string;
      description?: string;
      tags?: string[];
      _id?: string;
    },
  ) => void;
  showMediaUpdateActionBtns?: boolean;
  onMediaUpdate?: (input: EditMediaFileInput) => Promise<void>;
  setSelectedFile?: React.Dispatch<React.SetStateAction<TFileInfo[]>>;
  showTagsOnly?: boolean;
  removeFile?: (input: RemoveMultipleVersionsFromShelfInput) => void;
};
//editAMediaData;
export const FileSummery = (props: FileSummeryProps) => {
  const {
    singleFile,
    onMediaUpdate = () => {},
    setSelectedFile = () => {},
    showMediaUpdateActionBtns = false,
    updateUploadedFiles = () => {},
    showTagsOnly = false,
    removeFile = () => {},
  } = props;
  const { uploadProgress, file } = singleFile;
  const fileType = file.name.split(".").pop() ?? "";
  const fileTypeIcon = file.type.startsWith("image")
    ? "gallery"
    : FILE_TYPE_ICONS[fileType] || "unknown";

  const [isEdit, setIsEdit] = useState(false);
  const [isEditTags, setIsEditTags] = useState(false);
  const params = useParams();

  const onTagsChange = (newTags: string[]) => {
    updateUploadedFiles(singleFile?.id, { tags: newTags });
    try {
      onMediaUpdate({
        editId: singleFile?._id || "",
        editableObject: {
          tags: newTags || [],
          name: singleFile?.name || "",
          description: singleFile?.description || "",
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <li className={styles.filesSummeryContainer__singleFile}>
      <div className="flex items-center gap-4">
        {showMediaUpdateActionBtns && (
          <CheckboxTwo
            onChange={(value) => {
              setSelectedFile((pre) => {
                console.log("Current selected files:", pre);
                if (value) {
                  const updatedFiles = [...(pre || []), singleFile];
                  console.log("updatedFiles:", updatedFiles);
                  return updatedFiles;
                } else {
                  const updatedFiles = pre?.filter(
                    (file) => file?.id !== singleFile?.id,
                  );
                  console.log("updatedFiles:", updatedFiles);
                  return updatedFiles;
                }
              });
            }}
          />
        )}

        {singleFile?.thumbnail || singleFile?.url ? (
          <img
            src={singleFile?.thumbnail || singleFile?.url}
            alt="thumbnail"
            className="h-[34px] w-[34px] object-cover"
          />
        ) : (
          <Icon size={34}>{`/icons/${fileTypeIcon}.svg`}</Icon>
        )}
        <div className={styles.filesSummeryContainer__singleFileContent}>
          <div className={styles.filesSummeryContainer__singleFileHeader}>
            <p
              className={`${styles.filesSummeryContainer__singleFileName} line-clamp-1`}
            >
              {singleFile?.name || file.name}
            </p>
            <div className="flex items-center gap-4">
              {showMediaUpdateActionBtns && (
                <div className={styles.filesSummeryContainer__actionIcons}>
                  <Icon
                    size={14}
                    icon={faTag}
                    color={isEditTags ? "primary" : "Gray"}
                    className="cursor-pointer"
                    onClick={() => {
                      setIsEdit(false);
                      setIsEditTags((pre) => !pre);
                    }}
                  />
                  <Icon
                    size={14}
                    icon={faPen}
                    color={isEdit ? "primary" : "Gray"}
                    className="cursor-pointer"
                    onClick={() => {
                      setIsEditTags(false);
                      setIsEdit((pre) => !pre);
                    }}
                  />
                  <Icon
                    size={14}
                    icon={faTrash}
                    color={"var(--foreground)"}
                    className="cursor-pointer"
                    onClick={() => {
                      removeFile({
                        mediaVersionIds: [(singleFile?._id as string) || ""],
                        shelfVersionId:
                          (params?.shelves as string) ||
                          (params?.archiveId as string) ||
                          "",
                      });
                    }}
                  />
                </div>
              )}
              <Icon
                size={12}
                icon={faCheckCircle}
                color={
                  uploadProgress === 100
                    ? "var(--secondary)"
                    : "var(--foreground)"
                }
              />
            </div>
          </div>
          <ProgressBar uploadProgress={uploadProgress} />
        </div>
      </div>
      {showTagsOnly && !isEditTags && (
        <div className="flex items-center gap-2 pb-4">
          {singleFile?.tags?.map((tagItem) => (
            <Tag
              key={tagItem}
              tagName={tagItem}
              item={tagItem}
              onDelete={() => {
                const newTags = singleFile?.tags?.filter(
                  (existingTag) => existingTag !== tagItem,
                );
                onTagsChange && onTagsChange(newTags || []);
              }}
            />
          ))}
        </div>
      )}

      {isEditTags && (
        <AddTags tags={singleFile?.tags || []} onTagsChange={onTagsChange} />
      )}
      {isEdit && (
        <UpdateMediaInfo
          name={singleFile?.name || ""}
          description={singleFile?.description || ""}
          tags={singleFile?.tags || []}
          onSave={async (info: {
            name: string;
            description: string;
            tags?: string[];
          }) => {
            try {
              await onMediaUpdate({
                editId: singleFile?._id || "",
                editableObject: info,
              });
              props.updateUploadedFiles(singleFile?.id, info);
              setIsEdit(false);
            } catch (error) {
              console.log(error);
            }
          }}
          onCancel={() => setIsEdit(false)}
          showCancelButton={true}
        />
      )}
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
