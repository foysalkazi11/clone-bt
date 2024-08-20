import React from "react";
import styles from "../ContentList.module.scss";

type MediaInfoProps = {
  info: { [key: string]: string }[];
};
type MediaRollOverInfoProps = MediaInfoProps & {
  name: string;
  thumbnail: string;
};

const MediaRollOverInfo = ({
  info,
  name,
  thumbnail,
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
        <MediaInfo info={info} />
      </div>
    </div>
  );
};

export const MediaInfo = ({ info }: MediaInfoProps) => {
  return (
    <>
      {info?.map((obj, index) => {
        const [[key, value]] = Object.entries(obj);
        if (!value) {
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

export default MediaRollOverInfo;
