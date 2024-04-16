import React, { ChangeEvent, useRef } from "react";
import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadImage } from "utils/image/uploadImage";

interface ImageState {
  loading?: boolean;
  localUrl?: string;
  hash: string;
  url: string;
}
interface ImageToolProps {
  setImages: Dispatch<Image[]>;
}
const ImageTool = (props: ImageToolProps) => {
  const { setImages } = props;

  const fileRef = useRef<HTMLInputElement | null>(null);
  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const image = await uploadImage(file);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function () {
        const image = reader.result as string;
        setImages((images) => [...images, { hash: "", url: image }]);
      };
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className={styles.upload}>
      <label htmlFor="image-upload" className={getBtnClass()}>
        <Icon icon={faImage} size={13} />
      </label>
      <input ref={fileRef} type="file" id="image-upload" onChange={onUpload} />
    </div>
  );
};

export default ImageTool;
