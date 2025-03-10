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
    <div className="flex items-center justify-between h-20 w-full border-b-2 px-4">
      <div className={`${styles.headerContainer__left} w-[80%]`}>
        <div className={styles.headerContainer__mediaHeader}>
          <Icon size={28}>{icon}</Icon>
          <h6
            className={`${styles.headerContainer__mediaHeaderTitle} line-clamp-1`}
          >
            {name}
            {isPrivate && (
              <Icon icon={faLock} size={12} className="ml-2" color="gray" />
            )}
          </h6>
        </div>
        <div className={styles.headerContainer__mediaHeader}>
          <Avatar size="1.5rem" src={userImage} />
          <p className={styles.headerContainer__username}>{userName}</p>
        </div>
      </div>
      {thumbnail && (
        <img
          src={thumbnail}
          alt="thumbnail"
          className="h-full w-[20%] object-contain text-right"
        />
      )}
    </div>
  );
};

export default MediaDetailsHeader;
