import React, { Fragment } from "react";
import styles from "./MediaInfo.module.scss";
import { MediaDataType, MediaTypeEnum } from "@type/graphql";
import getUserName from "utils/string/userName";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import getLocaleDateString from "utils/date/getLocaleDateString";
import { formatDuration, formatFileSize } from "utils/string/convertFileData";
import getFileExtension from "utils/string/getFileExtension";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faArrowRight } from "@fortawesome/pro-light-svg-icons";
import getEntitySource from "utils/server/getSource";

interface MediaInfoProps {
  info: Record<string, string>;
}

export const MediaInfo = ({ info }: MediaInfoProps) => (
  <Fragment>
    {Object.entries(info).map(([key, value], index) => (
      <div key={index} className={styles.propertiesContainer}>
        <p className={styles["propertiesContainer--property"]}>{key}</p>
        <p className={styles["propertiesContainer--value"]}>
          <Icon
            icon={faArrowRight}
            size={12}
            className="mr-4"
            color="#707070"
          />
          {value}
        </p>
      </div>
    ))}
  </Fragment>
);

interface MediaRollOverInfoProps {
  name: string;
  thumbnail: string;
  media: MediaDataType;
}
const MediaRollOverInfo = ({
  name,
  thumbnail,
  media,
}: MediaRollOverInfoProps) => (
  <div className={styles.mediaRollOverInfoContainer}>
    <div className={styles.mediaRollOverInfoContainer__header}>
      <div className={styles.mediaRollOverInfoContainer__headerImage}>
        <img src={thumbnail} alt="thumbnail" />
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
      <MediaInfo info={getMediaMetadata(media)} />
    </div>
  </div>
);

export const getMediaMetadata = (
  media: MediaDataType,
): Record<string, string> => {
  if (!media) return {};

  // Define metadata mappings with their conditions
  const metadataRules = {
    Format: () => {
      const type = media.mediaType?.toLowerCase() || "";
      return media.mediaType === MediaTypeEnum.File
        ? `${capitalizeFirstLetter(type)}/${getFileExtension(media.url || "unknown")}`
        : capitalizeFirstLetter(type);
    },

    Size: () =>
      media.mediaType !== MediaTypeEnum.Link
        ? formatFileSize(parseFloat(media.size || "0"))
        : null,

    "Source Link": () =>
      media.mediaType === MediaTypeEnum.Link
        ? media.linkMetaData?.canonicalUrl || media.url
        : null,

    Duration: () => {
      const isMediaWithDuration = [
        MediaTypeEnum.Audio,
        MediaTypeEnum.Video,
      ].includes(media.mediaType);
      const duration =
        media.audioMetaData?.duration || media.videoMetaData?.duration;
      return isMediaWithDuration && duration
        ? formatDuration(parseFloat(duration))
        : null;
    },

    "Total Rating": () =>
      media.totalRatings
        ? `${media.totalRatings} (${media.ratingsCount})`
        : null,

    "Average Rating": () => media.averageRatings,
    Location: () => media.location,

    "Date Created": () => getLocaleDateString(new Date(media.createdAt || "")),

    "Date Modified": () =>
      getLocaleDateString(new Date(media.modifiedAt || media.createdAt || "")),

    "Added by": () => getUserName(media.senderInfo),

    Access: () => capitalizeFirstLetter(media.access?.toLowerCase() || ""),

    Source: () => {
      return getEntitySource(media);
    },
  };

  // Process rules and filter out empty values
  return Object.entries(metadataRules).reduce(
    (metadata, [key, rule]) => {
      const value = rule();
      if (value) metadata[key] = String(value);
      return metadata;
    },
    {} as Record<string, string>,
  );
};

export default MediaRollOverInfo;
