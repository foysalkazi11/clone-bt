import React, { ChangeEvent, useEffect, useRef } from "react";
import axios from "axios";

import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faImage } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadImage } from "utils/image/uploadImage";
import Tippy from "library/tippy";

export interface ImageState {
  id: string;
  name: string;
  url: string;
  objectUrl?: string;
  hash?: string;
  loading?: boolean;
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
            if (result?.request_id === image.id) {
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
      const imageId = Date.now() + i + file.name;
      uploadImage({ file, folderName: tenant, request_id: imageId });
      setImages((images) => [
        ...images,
        {
          id: imageId,
          name: file.name,
          url: "",
          hash: "",
          objectUrl: URL.createObjectURL(file),
          loading: true,
        },
      ]);
    }
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <Tippy content="Image">
      <div className={styles.upload}>
        <label htmlFor="image-upload" className={getBtnClass()}>
          <Icon icon={faImage} size={13} />
        </label>
        <input ref={fileRef} type="file" accept="image/*" multiple id="image-upload" onChange={onUpload} />
      </div>
    </Tippy>
  );
};

export default ImageTool;
