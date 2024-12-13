import Button from "@atomic/atoms/Button/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCheckCircle, faPlus } from "@fortawesome/pro-solid-svg-icons";
import React, { ChangeEvent, FormEvent, FormEventHandler } from "react";
import styles from "./LinkUpload.module.scss";
import { useLazyQuery } from "@apollo/client";
import { FormProvider, useForm } from "react-hook-form";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "@atomic/atoms/Notification.component";
import { LINK_PREVIEW } from "@graphql/shelf.graphql";
import { LinkPreviewQuery } from "@type/graphql";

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
};
type LinkUploadProps = {
  onLinkUploadToBacked?: (file: TLinkInfo[]) => Promise<void>;
  linkInfo: TLinkInfo[];
  setLinkInfo: React.Dispatch<React.SetStateAction<TLinkInfo[]>>;
};
const LinkUpload = ({
  onLinkUploadToBacked = async () => {},
  linkInfo,
  setLinkInfo,
}: LinkUploadProps) => {
  // const [linkInfo, setLinkInfo] = React.useState<TLinkInfo[]>([]);
  const methods = useForm({
    defaultValues,
  });
  const [handleLinkPreview, { loading }] = useLazyQuery(LINK_PREVIEW);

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
      await onLinkUploadToBacked([newLink]);
      setLinkInfo((pre) =>
        pre.map((info) =>
          info._id === response?._id
            ? { ...info, isUpdatedBackend: true }
            : info,
        ),
      );
    } catch (error) {
      notification("error", "Error Processing Link Preview");
    }

    // const formData = new FormData(e.currentTarget);
    // const formObject: { [key: string]: FormDataEntryValue } = {};
    // formData.forEach((value, key) => {
    //   formObject[key] = value;
    // });
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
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
            // placeholder="Paste a link here"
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
            {loading ? <Spinner size={24} /> : <Icon icon={faPlus} size={24} />}
          </Button>
        </form>
      </FormProvider>

      <div className={styles.linkPreviewContainer}>
        {linkInfo?.map((link) => (
          <LinkPreview key={link?._id} linkInfo={link} />
        ))}
      </div>
    </div>
  );
};

export default LinkUpload;

const LinkPreview = ({ linkInfo }: { linkInfo: TLinkInfo }) => {
  const { title, description, isUpdatedBackend, image } = linkInfo;

  return (
    <div className={styles.singleLinkPreviewContainer}>
      {image && (
        <img
          src={image}
          alt="image"
          className={styles.singleLinkPreviewContainer__image}
        />
      )}
      <div className={styles.singleLinkPreviewContainer__content}>
        <h3
          className={`${styles.singleLinkPreviewContainer__title} truncate line-clamp-one`}
        >
          {title}
        </h3>
        <div className={styles.singleLinkPreviewContainer__descriptionBox}>
          <p
            className={`${styles.singleLinkPreviewContainer__description} truncate line-clamp-two`}
          >
            {description}
          </p>
          <Icon
            size={12}
            icon={faCheckCircle}
            color={isUpdatedBackend ? "var(--secondary)" : "#D1CECE"}
          />
        </div>
      </div>
    </div>
  );
};
