import React, { useState } from "react";
import {
  FileSummery,
  FileSummeryProps,
  FileUploadProps,
  TFileInfo,
} from "../../../organism/Upload/FileUpload/FileUpload.component";
import {
  LinkPreview,
  LinkPreviewProps,
  LinkUploadProps,
  TLinkInfo,
} from "../../../organism/Upload/LinkUpload/LinkUpload.component";
import useToUpdateMediaData from "hooks/api/useToUpdateMediaData";
import SelectedActionsBar from "@atomic/organism/Upload/partials/SelectedActionsBar.component";
import {
  useToRemoveMultipleMediaData,
  useToUpdateMultipleMediaData,
} from "@atomic/organism/Upload/partials/useToUpdateMediaData";
import AddTags from "@atomic/organism/Upload/partials/AddTags.component";
import { useParams, useSearchParams } from "next/navigation";

// Types for arrays of files and links, not single items
export type MediaPreviewAfterUploadProps = {
  filesProps: FileUploadProps;
  linksProps: LinkUploadProps;
  // Optionally, you can add layout props or className if needed
  className?: string;
};

const MediaPreviewAfterUpload: React.FC<MediaPreviewAfterUploadProps> = ({
  filesProps,
  linksProps,
  className,
}) => {
  const {
    imageUploadFolder = "",
    onFileUploadToBacked = async () => {},
    uploadedFiles = [],
    setUploadedFiles = () => {},
    uploadBoxStyle = {},
    dropzoneOptions = {},
  } = filesProps;
  const {
    onLinkUploadToBacked = async () => {},
    linkInfo,
    setLinkInfo,
  } = linksProps;
  console.log({ linkInfo, uploadedFiles });
  const { onMediaUpdate, loading } = useToUpdateMediaData();
  const [selectedItems, setSelectedItems] = useState<TFileInfo[] | TLinkInfo[]>(
    [],
  );
  const [addTagsToSelected, setAddTagsToSelected] = useState(false);
  const { onMultipleMediaUpdate } = useToUpdateMultipleMediaData();
  const { onMultipleMediaRemove } = useToRemoveMultipleMediaData();
  const params = useParams();
  const searchParams = useSearchParams();
  const shelvesId = searchParams?.get("shelves");
  const [selectedType, setSelectedType] = useState<"file" | "link" | null>(
    null,
  );
  // files functionality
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
      isUpdatedBackend?: true;
    },
  ) => {
    setUploadedFiles((prev) =>
      prev.map((file) => (file.id === id ? { ...file, ...updateObj } : file)),
    );
  };

  return (
    <div
      className={className}
      style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
    >
      {selectedItems.length > 0 && (
        <SelectedActionsBar
          selectedCount={selectedItems.length}
          onAddTag={() => {
            setAddTagsToSelected((pre) => !pre);
          }}
          onDelete={async () => {
            if (selectedItems.length > 0) {
              const selectedFileId = selectedItems.map((file) => file?._id);
              setUploadedFiles((pre) =>
                pre?.filter((file) => !selectedFileId.includes(file?._id)),
              );
              try {
                await onMultipleMediaRemove({
                  mediaVersionIds: selectedItems.map((file) => file._id || ""),
                  shelfVersionId:
                    shelvesId || (params?.archiveId as string) || "",
                });
                const selectedItemsIds = selectedItems.map((file) => file?._id);
                setLinkInfo((pre) =>
                  pre?.filter((file) => !selectedItemsIds.includes(file?._id)),
                );
                setUploadedFiles((pre) =>
                  pre?.filter((file) => !selectedItemsIds.includes(file?._id)),
                );
                setSelectedItems([]);
              } catch (error) {
                console.log(error);
              }
            }
            setSelectedType(null);
          }}
          className="mt-4"
        />
      )}
      {addTagsToSelected && (
        <AddTags
          onTagsChange={async (tags) => {
            if (selectedItems.length > 0) {
              const selectedFileId = selectedItems.map((file) => file?._id);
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
            }
          }}
        />
      )}
      {/* Link Previews */}
      {linkInfo?.map((link) => (
        <LinkPreview
          key={link?.mediaInfo?._id || link?._id || Math.random()}
          linkInfo={link}
          showMediaUpdateActionBtns={true}
          onMediaUpdate={onMediaUpdate}
          setLinkInfo={setLinkInfo}
          setSelectedItems={setSelectedItems}
          showTagsOnly={
            addTagsToSelected
              ? selectedItems?.map((files) => files?._id).includes(link?._id)
              : false
          }
          setSelectedFile={(links) => {
            // if (!links.length) return;
            // setSelectedItems(links as TLinkInfo[]);
            // setSelectedLinks(links);
            // setSelectedFile([]);
            // setSelectedType(links.length > 0 ? "link" : null);
          }}
          removeLink={async (mediaVersionId) => {
            try {
              await onMultipleMediaRemove({
                mediaVersionIds: [mediaVersionId],
                shelfVersionId:
                  shelvesId || (params?.archiveId as string) || "",
              });
              setLinkInfo((pre) => {
                return pre?.filter(
                  (file) => file?.mediaInfo?._id !== mediaVersionId,
                );
              });
            } catch (error) {}
          }}
        />
      ))}
      {/* File Previews */}
      {uploadedFiles && uploadedFiles.length > 0 && (
        <ul
          className="flex flex-col gap-4 "
          style={{ listStyle: "none", padding: 0, margin: 0 }}
        >
          {uploadedFiles?.map((file) => (
            <FileSummery
              key={file._id || file.id}
              singleFile={file}
              updateUploadedFiles={updateUploadedFiles}
              showMediaUpdateActionBtns={true}
              onMediaUpdate={onMediaUpdate}
              setSelectedItems={setSelectedItems}
              setSelectedFile={(files) => {
                // setSelectedFile(files);
                // setSelectedLinks([]);
                // setSelectedType(files.length > 0 ? "file" : null);
              }}
              showTagsOnly={
                addTagsToSelected
                  ? selectedItems
                      ?.map((files) => files?._id)
                      .includes(file?._id)
                  : false
              }
              removeFile={async (mediaVersionId) => {
                try {
                  await onMultipleMediaRemove({
                    mediaVersionIds: [mediaVersionId],
                    shelfVersionId:
                      shelvesId || (params?.archiveId as string) || "",
                  });
                  setUploadedFiles((pre) =>
                    pre?.filter((file) => file?._id !== mediaVersionId),
                  );
                } catch (error) {
                  console.log(error);
                }
              }}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default MediaPreviewAfterUpload;
