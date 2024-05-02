import React, { ChangeEvent, useEffect, useRef } from "react";
import axios from "axios";

import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadImage } from "utils/image/uploadImage";
import { setFiles } from "@testing-library/user-event/dist/cjs/utils/index.js";

export interface ImageState {
  loading?: boolean;
  name: string;
  url: string;
  objectUrl?: string;
  hash: string;
}

interface ImageToolProps {
  tenant: string;
  setImages: Dispatch<ImageState[]>;
}

const ImageTool = (props: ImageToolProps) => {
  const { tenant, setImages } = props;

  useEffect(() => {
    axios.interceptors.response.use((response) => {
      const result = response.data?.data;
      if (result) {
        setImages((images) =>
          images.map((image) => {
            if (result?.file_url.includes(image.name)) {
              return {
                ...image,
                loading: false,
                url: result?.file_url,
                hash: result?.blurhash_code,
              };
            }
            return image;
          }),
        );
      }
      return response;
    });
  }, [setImages]);

  const fileRef = useRef<HTMLInputElement | null>(null);
  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setImages((images) => [
        ...images,
        {
          name: file.name,
          url: "",
          hash: "",
          objectUrl: URL.createObjectURL(file),
          loading: true,
        },
      ]);
      uploadImage(file, tenant);
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className={styles.upload}>
      <label htmlFor="image-upload" className={getBtnClass()}>
        <Icon icon={faImage} size={13} />
      </label>
      <input ref={fileRef} type="file" multiple id="image-upload" onChange={onUpload} />
    </div>
  );
};

export default ImageTool;
