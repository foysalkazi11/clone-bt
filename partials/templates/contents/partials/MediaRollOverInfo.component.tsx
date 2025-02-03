import React from "react";
import styles from "../ContentList.module.scss";
import { MediaTypeEnum } from "@type/graphql";
import getUserName from "utils/string/userName";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import getLocaleDateString from "utils/date/getLocaleDateString";
import { formatDuration, formatFileSize } from "utils/string/convertFileData";
import getFileExtension from "utils/string/getFileExtension";

type MediaInfoProps = {
  info: { [key: string]: string };
};
type MediaRollOverInfoProps = {
  name: string;
  thumbnail: string;
  media: MediaDataType;
};

const MediaRollOverInfo = ({
  name,
  thumbnail,
  media,
}: MediaRollOverInfoProps) => {
  return (
    <div className={styles.mediaRollOverInfoContainer}>
      <div className={styles.mediaRollOverInfoContainer__header}>
        <div className={styles.mediaRollOverInfoContainer__headerImage}>
          <img src={thumbnail} alt={"thumbnail"} />
        </div>
        <h4
          className={`${styles.mediaRollOverInfoContainer__headerTitle} truncate line-clamp-two`}
        >
          {name}
        </h4>
      </div>
      <div className={styles.mediaRollOverInfoContainer__properties}>
        <h4 className={styles.mediaRollOverInfoContainer__propertiesTitle}>
          Properties
        </h4>
        <MediaInfo info={arrangeMetadataInfo(media)} />
      </div>
    </div>
  );
};

export const MediaInfo = ({ info }: MediaInfoProps) => {
  return (
    <>
      {Object.entries(info)?.map((obj, index) => {
        const [key, value] = obj;
        if (!value || value === "") {
          return null;
        }
        return <MediaSingleInfo key={index} property={key} value={value} />;
      })}
    </>
  );
};

type MediaSingleProps = {
  property: string;
  value: string;
};
const MediaSingleInfo = ({ property = "", value = "" }: MediaSingleProps) => {
  return (
    <div className={styles.propertiesContainer}>
      <p className={styles[`propertiesContainer--property`]}>{property}:</p>
      <p className={styles[`propertiesContainer--value`]}>{value}</p>
    </div>
  );
};

export const arrangeMetadataInfo = (
  media: MediaDataType,
): { [key: string]: string } => {
  if (!media) return {};
  const {
    _id,
    name,
    type,
    url,
    mediaType,
    senderInfo,
    roomInfo,
    spaceInfo,
    createdAt,
    modifiedAt,
    linkType,
    blogId,
    audioMetaData,
    videoMetaData,
    imageMetaData,
    ratingsCount,
    linkMetaData,
    totalRatings,
    averageRatings,
    location,
    // link,
  } = media;
  const userName = getUserName(senderInfo);
  const metadata: { [key: string]: string } = {};
  metadata["Format"] =
    mediaType === MediaTypeEnum.File
      ? `${capitalizeFirstLetter(mediaType?.toLowerCase() || "")}/${getFileExtension(url || "unknown")}`
      : capitalizeFirstLetter(mediaType?.toLowerCase() || "");
  metadata["Size"] =
    mediaType === MediaTypeEnum.Link
      ? ""
      : formatFileSize(parseFloat(media?.size || "0"));
  metadata["Source Link"] =
    mediaType === MediaTypeEnum.Link
      ? linkMetaData?.canonicalUrl || url || ""
      : "";
  metadata["Duration"] =
    mediaType === MediaTypeEnum.Audio || mediaType === MediaTypeEnum.Video
      ? formatDuration(
          parseFloat(audioMetaData?.duration || videoMetaData?.duration || "0"),
        )
      : "";

  if (totalRatings) {
    metadata["Total Rating"] = totalRatings + `(${ratingsCount})`;
  }
  if (averageRatings) {
    metadata["Average Rating"] = averageRatings?.toString() || "";
  }

  if (location) {
    metadata["Location"] = location || "";
  }

  // metadata["Date Added"] = getLocaleDateString(new Date(createdAt || ""));
  metadata["Date Created"] = getLocaleDateString(new Date(createdAt || ""));
  metadata["Date Modified"] = getLocaleDateString(
    new Date(modifiedAt || createdAt || ""),
  );

  metadata["Added by"] = userName;
  metadata["Access"] = capitalizeFirstLetter(
    media?.access?.toLowerCase() || "",
  );

  // Object.entries(info).forEach(([key, value]) => {

  // });

  return metadata;
};

export default MediaRollOverInfo;
