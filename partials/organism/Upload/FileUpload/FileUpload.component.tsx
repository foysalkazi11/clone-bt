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
  SpaceAccessEnum,
} from "@type/graphql";
import Button from "@atomic/atoms/Button/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Tag from "@atomic/atoms/Tag/Tag.component";
import notification from "library/notification";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { useMutation } from "@apollo/client";
import participants from "@atomic/pages/participants";
import { EDIT_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import getFileExtension from "utils/string/getFileExtension";
import { Spinnaker } from "next/font/google";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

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

type FileUploadProps = {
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

  const [updateAMediaData, { loading: mediaDateEditLoading }] =
    useMutation(EDIT_A_MEDIA_DATA);

  const onMediaUpdate = async (input: EditMediaFileInput) => {
    try {
      await updateAMediaData({ variables: { input } });

      // notification("success", "Successfully updated");
    } catch (error) {
      console.error(error);
      // notification("error", "Failed updated");
    }
  };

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
            <FileSummery
              key={file.id}
              singleFile={file}
              updateUploadedFiles={updateUploadedFiles}
              showMediaUpdateActionBtns={showMediaUpdateActionBtns}
              onMediaUpdate={onMediaUpdate}
            />
          ))}
        </ul>
      ) : null}
    </div>
  );
};

type FileSummeryProps = {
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
};
//editAMediaData;
const FileSummery = (props: FileSummeryProps) => {
  const { singleFile, onMediaUpdate = () => {} } = props;
  const { uploadProgress, file } = singleFile;
  const fileType = file.name.split(".").pop() ?? "";
  const fileTypeIcon = file.type.startsWith("image")
    ? "gallery"
    : FILE_TYPE_ICONS[fileType] || "unknown";

  const [isEdit, setIsEdit] = useState(false);
  const [isEditTags, setIsEditTags] = useState(false);

  return (
    <li className={styles.filesSummeryContainer__singleFile}>
      <div className="flex items-center gap-4">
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
            <p className={styles.filesSummeryContainer__singleFileName}>
              {singleFile?.name || file.name}
            </p>
            <div className="flex items-center gap-4">
              {props?.showMediaUpdateActionBtns && (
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

      {isEditTags && <AddTags {...props} />}
      {isEdit && <UpdateMediaInfo {...props} setIsEdit={setIsEdit} />}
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

const AddTags = (props: FileSummeryProps) => {
  const { singleFile, updateUploadedFiles } = props;
  const [tag, setTag] = useState("");

  const updateMedia = (tags: string[]) => {
    try {
      props?.onMediaUpdate &&
        props?.onMediaUpdate({
          editId: singleFile?._id || "",
          editableObject: {
            tags: tags || [],
            //  name: singleFile?.name + "." + getFileExtension(singleFile?.file?.name || ""),
            name: singleFile?.name || "",
            description: singleFile?.description || "",
          },
        });
    } catch (error) {
      console.log(error);
    }
  };
  const addTag = () => {
    if (!tag) return;

    const newTags = [...(singleFile?.tags || []), tag];
    updateUploadedFiles(singleFile?.id, { tags: newTags });
    setTag("");
    updateMedia(newTags);
  };
  const removeTag = (tag: string) => {
    if (!tag) return;
    const newTags = singleFile?.tags?.filter((preTag) => preTag !== tag);
    updateUploadedFiles(singleFile?.id, { tags: newTags });
    updateMedia(newTags || []);
  };

  return (
    <div>
      <div className="flex items-center gap-2 pb-4">
        {singleFile?.tags?.map((tag, index) => (
          <Tag
            key={tag}
            tagName={tag}
            item={tag}
            onDelete={() => removeTag(tag)}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Textfield
          value={tag}
          onChange={(e) => setTag(e?.target?.value)}
          label="Add tags"
          name="tag"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTag();
            }
          }}
        />
        <Button
          type="button"
          align="center"
          variant="contained"
          color="secondary"
          // width={42}
          // height={42}
          onClick={addTag}
          //   className={styles.suggestionInputContainer__submitBtn}
        >
          <Icon icon={faPlus} size={24} />
        </Button>
      </div>
    </div>
  );
};
const UpdateMediaInfo = (
  props: FileSummeryProps & {
    setIsEdit: React.Dispatch<React.SetStateAction<boolean>>;
  },
) => {
  const {
    singleFile,
    updateUploadedFiles,
    onMediaUpdate = () => {},
    setIsEdit,
  } = props;
  const [mediaInfo, setMediaInfo] = useState<{ [key: string]: any }>({
    name: singleFile?.name || "",
    description: singleFile?.description || "",
  });
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   setMediaInfo({
  //     name: singleFile?.name || "",
  //     description: singleFile?.description || "",
  //   });
  // }, [singleFile?.description, singleFile?.name]);

  const updateMediaInfo = (name: string, value: string) => {
    setMediaInfo((pre) => ({ ...pre, [name]: value }));
  };

  const onSave = async () => {
    if (!mediaInfo?.name) return;
    const info = {
      tags: singleFile?.tags || [],
      name: mediaInfo?.name || singleFile?.name || "",
      description: mediaInfo?.description || singleFile?.description || "",
    };
    try {
      setLoading(true);
      await onMediaUpdate({
        editId: singleFile?._id || "",
        editableObject: {
          ...info,
        },
      }),
        updateUploadedFiles(singleFile?.id, { ...info });
      setIsEdit(false);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center flex-col gap-4 py-2">
      <Textfield
        label="Name"
        name="name"
        value={mediaInfo?.name || ""}
        onChange={(e) => updateMediaInfo("name", e?.target?.value)}
      />
      <Textarea
        label="Description"
        name="description"
        value={mediaInfo?.description || ""}
        onChange={(e) => updateMediaInfo("description", e?.target?.value)}
        style={{ minHeight: "3rem" }}
      />
      <div className="flex self-end gap-2">
        <Button
          type="button"
          align="center"
          variant="contained"
          color="secondary"
          // width={42}
          // height={42}
          onClick={onSave}
          //   className={styles.suggestionInputContainer__submitBtn}
          disabled={loading}
        >
          {loading ? <Spinner /> : "Update"}
        </Button>
      </div>
    </div>
  );
};

export default FileUpload;
