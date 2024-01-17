import React from "react";
import styles from "./Avatar.module.scss";
import Icon from "../Icon/Icon.component";
import { faUser } from "@fortawesome/pro-regular-svg-icons";

interface AvatarProps {
  src: string;
  size?: string;
  className?: string;
  status?: "hidden" | "online" | "offline";
}
const Avatar = (props: AvatarProps) => {
  const { src, size = "4rem", status = "hidden" } = props;
  return (
    <figure
      className={`${styles.avatar} ${status !== "hidden" ? styles[status] : ""}`}
      style={{ height: size, minWidth: size }}
    >
      {src ? <img className={styles.avatar__img} src={src} alt="Blending101 Logo" /> : <Icon icon={faUser} size={20} />}
    </figure>
  );
};

export default Avatar;
