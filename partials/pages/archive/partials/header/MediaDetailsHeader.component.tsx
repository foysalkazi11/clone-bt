import React from "react";
import styles from "./MediaDetailsHeader.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faLock } from "@fortawesome/pro-solid-svg-icons";

type MediaDetailsHeaderProps = {
  icon: string;
  name: string;
  thumbnail: string;
  userName: string;
  userImage: string;
  isPrivate?: boolean;
};
const MediaDetailsHeader = ({
  icon,
  name,
  thumbnail,
  userImage,
  userName,
  isPrivate,
}: MediaDetailsHeaderProps) => {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.headerContainer__left}>
        <div className={styles.headerContainer__mediaHeader}>
          <Icon size={30}>{icon}</Icon>
          <h6
            className={`${styles.headerContainer__mediaHeaderTitle} truncate line-clamp-two`}
          >
            {name || "The Title of media"}
            {isPrivate && (
              <Icon icon={faLock} size={12} className="ml-10" color="gray" />
            )}
          </h6>
        </div>
        <div className={styles.headerContainer__mediaHeader}>
          <Avatar size="1.8750rem" src={userImage} />
          <p className={styles.headerContainer__username}>{userName}</p>
        </div>
      </div>
      <div className={styles.headerContainer__right}>
        {" "}
        <img src={thumbnail} alt="thump" />
      </div>
    </div>
  );
};

export default MediaDetailsHeader;
