import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import styles from "../Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFile, faFilePlus } from "@fortawesome/pro-regular-svg-icons";
import getBtnClass from "../utils/getBtnClass";
import { uploadFile } from "utils/image/uploadFile";
import axios from "axios";
import Tippy from "library/tippy";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";

export interface FileState {
  id: string;
  loading?: boolean;
  type: string;
  name: string;
  url: string;
  size?: number;
  uploadUrl: string;
  thumbnail?: string;
}

interface FileToolProps {
  onContentsUpload: ReturnType<typeof useContents>["onContentsUpload"];
}

const FileTool = (props: FileToolProps) => {
  const { onContentsUpload } = props;

  const fileRef = useRef<HTMLInputElement | null>(null);
  const onUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    onContentsUpload(files);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <Tippy content="Files">
      <div className={styles.upload}>
        <label htmlFor="file-upload" className={getBtnClass()}>
          <Icon icon={faFilePlus} size={13} />
        </label>
        <input
          ref={fileRef}
          type="file"
          id="file-upload"
          multiple
          onChange={onUpload}
        />
      </div>
    </Tippy>
  );
};

export default FileTool;

export function getMediaType(fileType: string) {
  if (fileType.startsWith("image")) {
    return MediaTypeEnum.Image;
  }
  if (fileType.startsWith("video")) {
    return MediaTypeEnum.Video;
  }
  if (fileType.startsWith("audio")) {
    return MediaTypeEnum.Audio;
  }
  return MediaTypeEnum.File;
}

export const useContents = (id?: string) => {
  const [contents, setContents] = useState<ContentFragment[]>([]);
  console.log("Hello COntents from Editor: " + id);
  const onContentsUpload = async (files: FileList | null) => {
    if (!files) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const [name, ...extension] = file.name.split(".");
      const data = await uploadFile({ file: files[i] });
      setContents((prev) => [
        ...prev,
        {
          _id: data.fileId,
          name,
          image: data.thumbnail,
          url: data.url,
          loading: true,
          type: extension.pop(),
          mediaType: getMediaType(file.type),
          // size: `` + file.size,
        },
      ]);
    }
  };
  return { contents, setContents, onContentsUpload };
};
