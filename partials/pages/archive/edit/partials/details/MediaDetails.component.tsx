import Button from "@atomic/atoms/Button/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FileUpload, {
  TFileInfo,
} from "@atomic/organism/Upload/FileUpload/FileUpload.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import styles from "./MediaDetails.module.scss";
import { useFormContext } from "react-hook-form";
import Tag from "@atomic/atoms/Tag/Tag.component";
import notification from "@atomic/atoms/Notification.component";

const MediaDetailsForEdit = () => {
  const formContext = useFormContext();
  const tagsWatch: string[] = formContext.watch("tags");
  const [uploadedFiles, setUploadedFiles] = React.useState<TFileInfo[]>([]);

  const addTag = () => {
    const newTag = formContext.getValues().tag;
    if (!newTag) return notification("warning", "No tag specified");
    const newTags = [...tagsWatch, newTag];
    formContext.setValue("tags", newTags);
    formContext.setValue("tag", "");
  };

  const removeTag = (tag: string) => {
    const newTags = tagsWatch.filter((t) => t !== tag);
    formContext.setValue("tags", newTags);
  };

  return (
    <div className={styles.mediaEditContentContainer}>
      <Textfield label="Name" name="name" />
      <Textarea label="Description" name="description" />
      <div>
        <div className={styles.mediaEditContentContainer__fileUploadHeading}>
          <h6 className={styles.mediaEditContentContainer__fileUploadTitle}>
            File Thumbnail
          </h6>
          <p className={styles.mediaEditContentContainer__fileUploadSubTitle}>
            Recommended 640x360
          </p>
        </div>

        <FileUpload
          imageUploadFolder="shelf"
          onFileUploadToBacked={async (value) => {
            formContext.setValue("customThumbnail", value[0]?.url);
            return;
          }}
          uploadBoxStyle={{ maxHeight: "14rem", maxWidth: "100%" }}
          dropzoneOptions={{ multiple: false }}
          uploadedFiles={uploadedFiles}
          setUploadedFiles={setUploadedFiles}
        />
      </div>
      <div>
        <h6 className={styles.mediaEditContentContainer__tagTitle}>Tags</h6>
        <div className="flex ai-center gap-10">
          <Textfield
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
        <div className={styles.mediaEditContentContainer__tagsContainer}>
          {tagsWatch?.map((tag, index) => (
            <Tag key={tag} tagName={tag} item={tag} onDelete={removeTag} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MediaDetailsForEdit;
