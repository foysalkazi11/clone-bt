import React, { ChangeEvent, useEffect, useRef } from "react";
import { uploadImage } from "utils/image/uploadImage";
import axios from "axios";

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

const useImageUpload = (props: ImageToolProps) => {
  const { tenant, setImages } = props;
  const fileRef = useRef<HTMLInputElement | null>(null);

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

  const onUpload = async (files: FileList) => {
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

  return { fileRef, onUpload };
};

export default useImageUpload;
