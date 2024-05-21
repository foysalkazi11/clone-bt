import React from "react";
import styles from "./ThreadHeader.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { faCalendarDay, faHome, faEllipsisV, faArrowLeft } from "@fortawesome/pro-light-svg-icons";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import { SPACE_ICON } from "data/spaces";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

interface ThreadHeaderProps {
  title?: string;
  menu?: TMenu[];
}

const ThreadHeader = (props: ThreadHeaderProps) => {
  const { title = "Unknown" } = props;
  const { space } = useSpace();
  const isMobile = useMediaQuery("md");
  console.log(space.spaceType);
  return (
    <header className={styles.header}>
      <h3>
        <Icon icon={SPACE_ICON[space.spaceType]} size={20} color="#fd5109" />
        {title || <Skeleton width={300} />}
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
