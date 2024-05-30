import React from "react";
import styles from "./Avatar.module.scss";

interface AvatarProps {
  src: string | null | undefined;
  size?: Size;
  className?: string;
  status?: "hidden" | "online" | "offline";
  isUser?: boolean;
}

const Avatar = (props: AvatarProps) => {
  const { src, size = "4rem", status = "hidden", className, isUser } = props;

  return (
    <figure
      className={`${styles.avatar} ${status !== "hidden" ? styles[status] : ""} ${className ?? ""}`}
      style={{ height: size, width: size, minWidth: size }}
    >
      <img
        className={styles.avatar__img}
        src={isUser ? (src && src !== "" ? src : "/default-user.jpg") : "/default-user.jpg"}
        alt="Logo"
      />
    </figure>
  );
};

export default Avatar;
