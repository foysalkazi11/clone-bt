import Button from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCheckCircle, faPlus } from "@fortawesome/pro-solid-svg-icons";
import React, {
  ChangeEvent,
  FormEvent,
  FormEventHandler,
  useEffect,
  useState,
} from "react";
import styles from "./LinkUpload.module.scss";
import { useLazyQuery } from "@apollo/client";
import { FormProvider, useForm } from "react-hook-form";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "library/notification";
import { LINK_PREVIEW } from "@graphql/shelf.graphql";
import {
  EditMediaFileInput,
  LinkPreviewQuery,
  MediaTypeEnum,
  MediaVersion,
  RemoveMultipleVersionsFromShelfInput,
} from "@type/graphql";
import { faPen, faTag, faTrash } from "@fortawesome/pro-light-svg-icons";
import AddTags from "../partials/AddTags.component";
import UpdateMediaInfo from "../partials/UpdateMediaInfo.component";
import { useToUpdateMultipleMediaData } from "../partials/useToUpdateMediaData";
import SelectedActionsBar from "../partials/SelectedActionsBar.component";
import Tag from "@atomic/atoms/Tag/Tag.component";
import CheckboxTwo from "@atomic/atoms/Forms/checkbox/CheckBoxTwo.component";
import { useToRemoveMultipleMediaData } from "../partials/useToUpdateMediaData";
import { useParams } from "next/navigation";
import useToUpdateMediaData from "hooks/api/useToUpdateMediaData";
import { TFileInfo } from "../FileUpload/FileUpload.component";

const urlRegex =
  /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/i;

const textFieldStyles: React.CSSProperties = {
  border: "1px dotted var(--secondary)",
  width: "100%",
};

type TDefaultValues = {
  link: string;
};

const defaultValues: TDefaultValues = {
  link: "",
};
export type TLinkInfo = LinkPreviewQuery["linkPreview"] & {
  isUpdatedBackend: boolean;
  tags?: string[];
  mediaInfo?: MediaVersion;
  mediaType?: MediaTypeEnum;
};
export type LinkUploadProps = {
  onLinkUploadToBacked?: (file: TLinkInfo[]) => Promise<any>;
  linkInfo: TLinkInfo[];
  setLinkInfo: React.Dispatch<React.SetStateAction<TLinkInfo[]>>;
  showMediaUpdateActionBtns?: boolean;
};
const LinkUpload = ({
  onLinkUploadToBacked = async () => {},
  linkInfo,
  setLinkInfo,
  showMediaUpdateActionBtns = false,
}: LinkUploadProps) => {
  // const [linkInfo, setLinkInfo] = React.useState<TLinkInfo[]>([]);
  const methods = useForm({
    defaultValues,
  });
  const [handleLinkPreview, { loading }] = useLazyQuery(LINK_PREVIEW);
  const { onMediaUpdate } = useToUpdateMediaData();
  const [selectedFile, setSelectedFile] = useState<TLinkInfo[]>([]);
  const [addTagsToSelected, setAddTagsToSelected] = useState(false);
  const { onMultipleMediaUpdate } = useToUpdateMultipleMediaData();
  const { onMultipleMediaRemove } = useToRemoveMultipleMediaData();
  const params = useParams();
  useEffect(() => {
    if (selectedFile.length === 0) {
      setAddTagsToSelected(false);
    }
  }, [selectedFile.length]);

  const onSubmit = async (inputData: TDefaultValues) => {
    try {
      const { data } = await handleLinkPreview({
        variables: { link: inputData?.link },
      });
      const response = data?.linkPreview;

      let newLink: TLinkInfo = {
        ...response,
        isUpdatedBackend: false,
        link: response?.link || "",
        image: response?.image || response?.platform?.favicon || "",
        title: response?.title || "",
        url: response?.url || "",
      };

      methods.reset();
      const responseBackend: Array<MediaVersion> = await onLinkUploadToBacked([
        newLink,
      ]);
      if (responseBackend && responseBackend.length > 0) {
        const mediaInfo = responseBackend?.[0];
        newLink.mediaInfo = mediaInfo;
        newLink.isUpdatedBackend = true;
        newLink._id = mediaInfo?._id;
        newLink.mediaType = MediaTypeEnum.Link;
        setLinkInfo((pre) => [newLink, ...(pre || [])]);
      }
    } catch (error) {
      notification("error", "Error Processing Link Preview");
    }
  };
  return (
    <div>
      <FormProvider {...methods}>
        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className={styles.linkUploadInputBox}
        >
          <Textfield
            label="Link"
            style={textFieldStyles}
            variant="secondary"
            placeholder="Enter link here"
            {...methods.register("link", {
              required: "This is required.",
              validate: (value) =>
                urlRegex.test(value) || "Please enter a valid URL",
            })}
          />
          <Button
            type="submit"
            align="center"
            variant="contained"
            color="secondary"
            width={42}
            height={42}
            disabled={loading}
            // onClick={(e) => handleSubmit(e)}
            // style={{ backgroundColor: "var(--background)" }}
          >
            {loading ? (
              <span>
                <Spinner size={24} />
              </span>
            ) : (
              <Icon icon={faPlus} size={24} />
            )}
          </Button>
        </form>
      </FormProvider>

      {selectedFile?.length ? (
        <SelectedActionsBar
          selectedCount={selectedFile?.length}
          onAddTag={() => {
            setAddTagsToSelected((pre) => !pre);
          }}
          onDelete={async () => {
            const selectedFileId = selectedFile?.map(
              (file) => file?.mediaInfo?._id,
            );
            setLinkInfo((pre) =>
              pre?.filter(
                (file) => !selectedFileId.includes(file?.mediaInfo?._id),
              ),
            );
            try {
              await onMultipleMediaRemove({
                mediaVersionIds: selectedFile.map(
                  (file) => file?.mediaInfo?._id || "",
                ),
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
            const selectedFileId = selectedFile?.map(
              (file) => file?.mediaInfo?._id,
            );

            setLinkInfo((pre) =>
              pre?.map((file) =>
                selectedFileId.includes(file?.mediaInfo?._id)
                  ? { ...file, tags: [...(file?.tags || []), ...tags] }
                  : file,
              ),
            );
            try {
              await onMultipleMediaUpdate(
                linkInfo?.map((file) => ({
                  editId: file?.mediaInfo?._id || "",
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

      {/* <div className={styles.linkPreviewContainer}>
        {linkInfo?.map((link) => (
          <LinkPreview
            key={link?._id}
            linkInfo={link}
            showMediaUpdateActionBtns={showMediaUpdateActionBtns}
            onMediaUpdate={onMediaUpdate}
            setLinkInfo={setLinkInfo}
            showTagsOnly={
              addTagsToSelected
                ? selectedFile?.map((files) => files?._id).includes(link?._id)
                : false
            }
            setSelectedFile={setSelectedFile}
          />
        ))}
      </div> */}
    </div>
  );
};

export default LinkUpload;

export type LinkPreviewProps = {
  linkInfo: TLinkInfo;
  showMediaUpdateActionBtns?: boolean;
  onMediaUpdate: (input: EditMediaFileInput) => Promise<void>;
  setLinkInfo: React.Dispatch<React.SetStateAction<TLinkInfo[]>>;
  showTagsOnly?: boolean;
  setSelectedFile?: React.Dispatch<React.SetStateAction<TLinkInfo[]>>;
  removeLink?: (mediaVersionId: string) => void;
  setSelectedItems: React.Dispatch<
    React.SetStateAction<TLinkInfo[] | TFileInfo[]>
  >;
};

export const LinkPreview = ({
  linkInfo,
  showMediaUpdateActionBtns = false,
  onMediaUpdate,
  setLinkInfo,
  showTagsOnly = false,
  setSelectedFile = () => {},
  removeLink = () => {},
  setSelectedItems = () => {},
}: LinkPreviewProps) => {
  const { title, description, isUpdatedBackend, image } = linkInfo;
  const [isEdit, setIsEdit] = useState(false);
  const [isEditTags, setIsEditTags] = useState(false);

  const onTagsChange = (newTags: string[]) => {
    setLinkInfo((pre) =>
      pre?.map((link) =>
        link?.mediaInfo?._id === linkInfo?.mediaInfo?._id
          ? { ...link, tags: newTags }
          : link,
      ),
    );
    try {
      onMediaUpdate({
        editId: linkInfo?.mediaInfo?._id || "",
        editableObject: {
          tags: newTags || [],
          // name: linkInfo?.title || "",
          // description: linkInfo?.description || "",
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={styles.singleLinkPreviewContainer}>
      <div className="flex items-center gap-4">
        {showMediaUpdateActionBtns && (
          <CheckboxTwo
            onChange={(value) => {
              const checked = value.target.checked;

              setSelectedItems((pre) => {
                if (checked) {
                  const updatedFiles = [
                    ...(pre || []),
                    linkInfo,
                  ] as TLinkInfo[];
                  return updatedFiles;
                } else {
                  const updatedFiles = pre?.filter(
                    (file) => file?._id !== linkInfo?._id,
                  ) as TLinkInfo[];
                  return updatedFiles;
                }
              });
            }}
          />
        )}
        {image && (
          <img
            src={image}
            alt="image"
            className={styles.singleLinkPreviewContainer__image}
          />
        )}
        <div className={styles.singleLinkPreviewContainer__content}>
          <div className={`${styles.singleLinkPreviewContainer__header}`}>
            <h3
              className={`${styles.singleLinkPreviewContainer__title} line-clamp-1`}
            >
              {title}
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4">
                {showMediaUpdateActionBtns && (
                  <div
                    className={styles.singleLinkPreviewContainer__actionIcons}
                  >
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
                      onClick={() =>
                        removeLink((linkInfo.mediaInfo?._id as string) || "")
                      }
                    />
                  </div>
                )}
              </div>
              <Icon
                size={12}
                icon={faCheckCircle}
                color={isUpdatedBackend ? "var(--secondary)" : "#D1CECE"}
              />
            </div>
          </div>

          <div className={styles.singleLinkPreviewContainer__descriptionBox}>
            <p
              className={`${styles.singleLinkPreviewContainer__description} line-clamp-1`}
            >
              {description}
            </p>
          </div>
        </div>
      </div>

      {showTagsOnly && !isEditTags && (
        <div className="flex items-center gap-2 pb-4">
          {linkInfo?.tags?.map((tagItem) => (
            <Tag
              key={tagItem}
              tagName={tagItem}
              item={tagItem}
              onDelete={() => {
                const newTags = linkInfo?.tags?.filter(
                  (existingTag) => existingTag !== tagItem,
                );
                onTagsChange && onTagsChange(newTags || []);
              }}
            />
          ))}
        </div>
      )}

      {isEditTags && (
        <AddTags tags={linkInfo?.tags || []} onTagsChange={onTagsChange} />
      )}
      {isEdit && (
        <UpdateMediaInfo
          name={linkInfo?.title || ""}
          description={linkInfo?.description || ""}
          tags={linkInfo?.tags || []}
          onSave={async (info) => {
            try {
              await onMediaUpdate({
                editId: linkInfo?.mediaInfo?._id || "",
                editableObject: {
                  name: info?.name || linkInfo?.title,
                  description: info?.description || linkInfo?.description,
                },
              });
              setLinkInfo((pre) =>
                pre?.map((link) =>
                  link?.mediaInfo?._id === linkInfo?.mediaInfo?._id
                    ? {
                        ...link,
                        title: info?.name || linkInfo?.title,
                        description: info?.description || linkInfo?.description,
                      }
                    : link,
                ),
              );
              // props.updateUploadedFiles(singleFile?.id, info);
              setIsEdit(false);
            } catch (error) {
              console.log(error);
            }
          }}
          onCancel={() => setIsEdit(false)}
          showCancelButton={true}
        />
      )}
    </div>
  );
};
