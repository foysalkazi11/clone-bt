import React, { ChangeEvent, useRef } from "react";
import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";

interface ImageToolProps {
  setImages: Dispatch<(File | Image)[]>;
  onResize?: () => void;
}
const ImageTool = (props: ImageToolProps) => {
  const { setImages, onResize } = props;
  const fileRef = useRef<HTMLInputElement | null>(null);
  const onUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (onResize) onResize();
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setImages((images) => images.concat(file));
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className={styles.upload}>
      <label htmlFor="file-upload" className={getBtnClass()}>
        <Icon icon={faImage} size={13} />
      </label>
      <input ref={fileRef} type="file" id="file-upload" onChange={onUpload} />
    </div>
  );
};
export default ImageTool;
