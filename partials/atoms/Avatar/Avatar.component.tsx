import React from "react";
import styles from "./Avatar.module.scss";
import { useUser } from "context/Auth.context";
import TippyTooltip from "library/tippy";
import { useTenant } from "context/Tenant.context";
import { useParams } from "next/navigation";
import { getAvatarPath } from "configs/images";

export interface AvatarProps {
  userId?: string;
  src?: string | null | undefined;
  size?: Size;
  className?: string;
  status?: "hidden" | "online" | "offline";
  isUser?: boolean;
  userName?: string;
  avatarClick?: () => void;
  statusPosition?: "top-right" | "bottom-right" | "top-left" | "bottom-left";
  indicatorStyle?: React.CSSProperties;
  indicatorSize?: "small" | "regular";
}

const Avatar = (props: AvatarProps) => {
  const {
    userId,
    src,
    size = "1.5625rem",
    status = "hidden",
    className,
    userName = "",
    avatarClick = () => {},
    statusPosition = "bottom-left",
    indicatorStyle = "",
    indicatorSize = "small",
  } = props;
  const { tenant } = useParams<Params>();
  const user = useUser();
  const userImg = userId
    ? getAvatarPath(tenant, userId, {
        domain: true,
        version: true,
      })
    : user?.id
      ? src
        ? src
        : "/assets/images/placeholder/default-user.jpg"
      : "/assets/images/placeholder/default-user.jpg";

  return (
    <AvatarUnderToolTip userName={userName}>
      <figure
        className={`${styles.avatar} 
          ${status !== "hidden" ? styles[status] : ""}
          ${statusPosition ? styles[`position-${statusPosition}`] : ""}
          ${className ?? ""}`}
        style={{ height: size, width: size, minWidth: size }}
        onClick={avatarClick}
      >
        <img className={styles.avatar__img} src={userImg} alt="Logo" />
        {(status === "online" || status === "offline") && (
          <div
            className={`${styles[`indicator--${indicatorSize}`]} ${styles.indicator} ${styles[`indicator--${status}`]}`}
            style={{
              ...indicatorStyle,
            }}
          />
        )}
      </figure>
    </AvatarUnderToolTip>
  );
};

type AvatarUnderToolTipProps = {
  children: React.JSX.Element;
  userName?: string;
};

const AvatarUnderToolTip = ({
  userName,
  children,
}: AvatarUnderToolTipProps) => {
  if (userName)
    return <TippyTooltip content={userName}>{children}</TippyTooltip>;
  return children;
};

export default Avatar;
