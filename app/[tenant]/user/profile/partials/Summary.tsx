import Icon from "@atomic/atoms/Icon/Icon.component";
import Upload from "@atomic/organism/Upload/Upload.component";
import { faCamera } from "@fortawesome/pro-light-svg-icons";
import { UserQuery } from "@type/graphql";
import { Fragment } from "react";
import { useFormContext } from "react-hook-form";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

import styles from "../page.module.scss";
import { TUser } from "../page";
import { useParams } from "next/navigation";
import imagePaths from "configs/images";

const Summary = (props: UserQuery["getUserInfo"]) => {
  const { register, watch, setValue } = useFormContext<TUser>();
  const picture = watch("image");
  const params = useParams();
  const image =
    picture instanceof File
      ? URL.createObjectURL(picture)
      : imagePaths.profile(
          params?.tenant as string,
          props?._id,
          "avatar",
          true,
        ) ||
        props?.image ||
        "/assets/images/placeholder/default-user.jpg";

  const onImageUpload = (files: FileList) => {
    setValue("image", files[0]);
  };

  return (
    <div className={styles.summary}>
      <Upload className={styles.summary__image} onUpload={onImageUpload}>
        {() => (
          <Fragment>
            <img src={image} alt="Profile Image" />
            <span className={styles.summary__upload}>
              <Icon icon={faCamera} size={16} />
            </span>
          </Fragment>
        )}
      </Upload>
      <div className={styles.summary__info}>
        <h2>{`${props?.firstName} ${props?.lastName}`} </h2>
        <p>{capitalizeFirstLetter(props?.role?.toLowerCase() || "")}</p>
        <p>{props?.email}</p>
      </div>
      <div className={styles.summary__about}>
        <h3>About Me</h3>
        <textarea {...register("description")} />
      </div>
    </div>
  );
};

export default Summary;
