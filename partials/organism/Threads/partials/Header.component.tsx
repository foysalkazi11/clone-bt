import React from "react";
import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faHome,
  faEllipsisV,
  faDoorOpen,
  faRightFromBracket,
  faArrowLeft,
} from "@fortawesome/pro-light-svg-icons";
import { useSpace } from "context/Space.context";
import { SPACE_ICON } from "data/spaces";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { useRoom } from "context/Room.context";
import { useParams } from "next/navigation";

interface ThreadHeaderProps {
  isRoom: boolean;
  title?: string;
}

const ThreadHeader = (props: ThreadHeaderProps) => {
  const { title = "Unknown" } = props;
  const { spaceType } = useParams<{ spaceType: string }>();
  const { isRoom, name, exitRoom } = useRoom();
  const isMobile = useMediaQuery("md");

  const headline = isRoom ? name : title;
  return (
    <header className={styles.header}>
      <h3>
        {isRoom && (
          <IconButton
            icon={faArrowLeft}
            variant="fade"
            onClick={exitRoom}
            className="mr-20"
            iconColor="primary"
          />
        )}
        <Icon
          icon={isRoom ? faDoorOpen : SPACE_ICON[spaceType.toLocaleUpperCase()]}
          size={20}
          color="#fd5109"
        />
        {headline || <Skeleton width={300} />}
      </h3>
      {!isMobile && (
        <Menu items={[{ title: "Archive", icon: faHome }]}>
          <IconButton icon={faEllipsisV} variant="fade" />
        </Menu>
      )}
    </header>
  );
};

export default ThreadHeader;
