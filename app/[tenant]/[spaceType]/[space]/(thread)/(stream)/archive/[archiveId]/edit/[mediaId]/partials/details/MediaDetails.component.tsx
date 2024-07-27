import Button from "@atomic/atoms/Button/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import FileUpload from "@atomic/organism/Upload/FileUpload/FileUpload.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import styles from "./MediaDetails.module.scss";

const MediaDetailsForEdit = () => {
  return (
    <div className={styles.mediaEditContentContainer}>
      <Textfield label="Name" />
      <Textarea label="Description" />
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
          onFileUploadToBacked={async () => {}}
          uploadBoxStyle={{ maxHeight: "14rem", maxWidth: "100%" }}
        />
      </div>
      <div>
        <h6 className={styles.mediaEditContentContainer__tagTitle}>Tags</h6>
        <div className="flex ai-center gap-10">
          <Textfield label="Add tags" />
          <Button
            type="button"
            align="center"
            variant="contained"
            color="secondary"
            // width={42}
            // height={42}
            // onClick={methods.handleSubmit(onSubmit)}
            //   className={styles.suggestionInputContainer__submitBtn}
          >
            <Icon icon={faPlus} size={24} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MediaDetailsForEdit;
