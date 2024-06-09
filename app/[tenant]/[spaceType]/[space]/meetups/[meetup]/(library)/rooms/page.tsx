"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  IconDefinition,
  faChevronRight,
  faDoorClosed,
  faDoorOpen,
  faEllipsisVertical,
  faMegaphone,
  faPlus,
  faShuffle,
  faStopwatch,
  faUsers,
} from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./page.module.scss";
import Link from "next/link";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faBold, faBolt } from "@fortawesome/pro-solid-svg-icons";
import Menu from "@atomic/atoms/Menu/Menu.component";

const tools = [
  { title: "Announce", icon: faMegaphone },
  { title: "Remix", icon: faShuffle },
  { title: "Open", icon: faDoorOpen },
  { title: "Close", icon: faDoorClosed },
];

const roomsMenu = [
  { title: "Open", icon: faDoorOpen, handler: () => {} },
  { title: "Close", icon: faDoorClosed, handler: () => {} },
  { title: "Announce", icon: faMegaphone, handler: () => {} },
];

const Rooms = () => {
  return (
    <div>
      <Actionbar title="Breakout Rooms">
        <IconButton variant="outline" icon={faPlus} />
      </Actionbar>

      <div className={styles.roomsContainer}>
        <div className={styles.roomsContainer__toolbarContainer}>
          {tools.map((tool, i) => (
            <Tool key={i} icon={tool.icon} title={tool.title} />
          ))}
        </div>
        <div className={styles.roomCardContainer}>
          <Room />
          <Room />
          <Room />
        </div>
      </div>
    </div>
  );
};

const Room = () => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardContainer__titleBox}>
        <p className={styles.cardContainer__title}>Blending Demo Kitchen</p>
        <div className="flex">
          <Icon className="mr-10" size={16} icon={faBolt} color="#28C397" />
          <Menu items={roomsMenu}>
            <Icon size={16} icon={faEllipsisVertical} color="#707070" />
          </Menu>
        </div>
      </div>
      <p className={styles.cardContainer__description}>
        Blending demonstrations are scheduled for the conference. Visit for
        replay if live demo is missed.
      </p>
      <div className={styles.cardContainer__infoBox}>
        <div className={styles.cardContainer__info}>
          <Icon size={16} icon={faStopwatch} color="#000000" />
          <p className={styles.cardContainer__timeAndDuration}>26:32</p>
          <div className={styles.cardContainer__divider} />
          <p className={styles.cardContainer__timeAndDuration}>30:00</p>
        </div>
        <div className={styles.cardContainer__info}>
          <Icon size={18} icon={faUsers} color="#707070" />
          <p className={styles.cardContainer__timeAndDuration}>6</p>
        </div>
        <Link href={"#"} className={styles.cardContainer__enterBtn}>
          Enter
          <Icon icon={faChevronRight} size={15} />
        </Link>
      </div>
    </div>
  );
};

type ToolProps = {
  title?: string;
  icon?: IconDefinition;
};

const Tool = ({ title = "Name", icon = faPlus }: ToolProps) => {
  return (
    <div className={styles.roomsContainer__toolContainer}>
      <IconButton iconSize={24} icon={icon} iconColor="#000000" />
      <p className={styles.roomsContainer__toolName}>{title}</p>
    </div>
  );
};

export default Rooms;
