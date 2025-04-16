import Button from "@atomic/atoms/Button/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCheckCircle, faPlus } from "@fortawesome/pro-solid-svg-icons";
import React, {
  ChangeEvent,
  FormEvent,
  FormEventHandler,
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
  MediaVersion,
} from "@type/graphql";
import { faPen, faTag, faTrash } from "@fortawesome/pro-light-svg-icons";
import AddTags from "../partials/AddTags.component";
import UpdateMediaInfo from "../partials/UpdateMediaInfo.component";
import useToUpdateMediaData from "../partials/useToUpdateMediaData";

const urlRegex =
  /^(https?:\/\/)?((([a-z\d]([a-z\d-]*[a-z\d])*)\.)+[a-z]{2,}|((\d{1,3}\.){3}\d{1,3}))(:\d+)?(\/[-a-z\d%_.~+]*)*(\?[;&a-z\d%_.~+=-]*)?(\#[-a-z\d_]*)?$/i;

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
};
type LinkUploadProps = {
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
        image: response?.image || "",
        title: response?.title || "",
        url: response?.url || "",
      };
      setLinkInfo((pre) => [newLink, ...(pre || [])]);
      methods.reset();
      const responseBackend: Array<MediaVersion> = await onLinkUploadToBacked([
        newLink,
      ]);
      if (responseBackend && responseBackend.length > 0) {
        const mediaInfo = responseBackend?.[0];
        setLinkInfo((pre) =>
          pre.map((info) =>
            info._id === response?._id
              ? { ...info, isUpdatedBackend: true, mediaInfo }
              : info,
          ),
        );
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

      <div className={styles.linkPreviewContainer}>
        {linkInfo?.map((link) => (
          <LinkPreview
            key={link?._id}
            linkInfo={link}
            showMediaUpdateActionBtns={showMediaUpdateActionBtns}
            onMediaUpdate={onMediaUpdate}
            setLinkInfo={setLinkInfo}
          />
        ))}
      </div>
    </div>
  );
};

export default LinkUpload;

const LinkPreview = ({
  linkInfo,
  showMediaUpdateActionBtns = false,
  onMediaUpdate,
  setLinkInfo,
}: {
  linkInfo: TLinkInfo;
  showMediaUpdateActionBtns?: boolean;
  onMediaUpdate: (input: EditMediaFileInput) => Promise<void>;
  setLinkInfo: React.Dispatch<React.SetStateAction<TLinkInfo[]>>;
}) => {
  const { title, description, isUpdatedBackend, image } = linkInfo;
  const [isEdit, setIsEdit] = useState(false);
  const [isEditTags, setIsEditTags] = useState(false);

  return (
    <div className={styles.singleLinkPreviewContainer}>
      <div className="flex items-center gap-2">
        {image && (
          <img
            src={image}
            alt="image"
            className={styles.singleLinkPreviewContainer__image}
          />
        )}
        <div className={styles.singleLinkPreviewContainer__content}>
          <div className={`${styles.singleLinkPreviewContainer__header}`}>
            <h3 className={`${styles.singleLinkPreviewContainer__title}`}>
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
              className={`${styles.singleLinkPreviewContainer__description} truncate line-clamp-one`}
            >
              {description}
            </p>
          </div>
        </div>
      </div>
      {isEditTags && (
        <AddTags
          tags={linkInfo?.tags || []}
          onTagsChange={(newTags: string[]) => {
            setLinkInfo((pre) =>
              pre?.map((link) =>
                link?._id === linkInfo?._id ? { ...link, tags: newTags } : link,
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
          }}
        />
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
                  link?._id === linkInfo?._id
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
