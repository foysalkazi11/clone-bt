import React from "react";
import styles from "./Avatar.module.scss";
import { useUser } from "context/Auth.context";

interface AvatarProps {
  src: string | null | undefined;
  size?: Size;
  className?: string;
  status?: "hidden" | "online" | "offline";
  isUser?: boolean;
}

const Avatar = (props: AvatarProps) => {
  const { src, size = "4rem", status = "hidden", className, isUser } = props;
  const user = useUser();
  const userImg = user?.id
    ? src
      ? src
      : "/default-user.jpg"
    : "/default-user.jpg";

  return (
    <figure
      className={`${styles.avatar} ${
        status !== "hidden" ? styles[status] : ""
      } ${className ?? ""}`}
      style={{ height: size, width: size, minWidth: size }}
    >
      <img className={styles.avatar__img} src={userImg} alt="Logo" />
    </figure>
  );
};

export default Avatar;
