import React from "react";
import styles from "./ThreadHeader.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { faCalendarDay, faHome, faEllipsisV, faArrowLeft } from "@fortawesome/pro-light-svg-icons";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import { SPACE_ICON } from "data/spaces";

interface ThreadHeaderProps {
  title?: string;
  menu?: TMenu[];
}

const ThreadHeader = (props: ThreadHeaderProps) => {
  const { title = "Unknown" } = props;
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();
  return (
    <div className={styles.header}>
      <IconButton
        icon={faArrowLeft}
        onClick={() => dispatch({ type: "TOGGLE_PANEL", payload: "left" })}
        className={styles.library}
      />
      <h3>
        <Icon icon={SPACE_ICON[space.spaceType]} size={20} color="#fd5109" />
        {title}
      </h3>
      <Menu items={[{ title: "Archive", icon: faHome }]}>
        <IconButton icon={faEllipsisV} variant="fade" className={styles.menu} />
      </Menu>
    </div>
  );
};

export default ThreadHeader;
