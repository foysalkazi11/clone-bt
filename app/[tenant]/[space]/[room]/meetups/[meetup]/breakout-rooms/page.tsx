"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  IconDefinition,
  faDoorClosed,
  faDoorOpen,
  faMegaphone,
  faPlus,
  faShuffle,
  faTimes,
} from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./page.module.scss";
import Room from "./partials/room/BreakoutRoom.component";
import CreateBreakoutRoom from "./partials/createRoom/CreateRoom.component";

const tools = [
  { title: "Announce", icon: faMegaphone },
  { title: "Remix", icon: faShuffle },
  { title: "Open", icon: faDoorOpen },
  { title: "Close", icon: faDoorClosed },
];

type View = "rooms" | "createRoom" | "settings";

const Rooms = () => {
  const [view, setView] = React.useState<View>("rooms");
  const views = React.useMemo(
    () => ({
      rooms: <BreakoutRooms />,
      createRoom: <CreateBreakoutRoom />,
      settings: <div>Settings</div>,
    }),
    [],
  );

  const changeView = (value: View) => {
    setView(value);
  };
  return (
    <div>
      <Actionbar title="Breakout Rooms">
        <IconButton
          onClick={() => changeView(view === "rooms" ? "createRoom" : "rooms")}
          variant="outline"
          icon={view === "rooms" ? faPlus : faTimes}
        />
      </Actionbar>
      {views[view]}
    </div>
  );
};

const BreakoutRooms = () => {
  return (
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
  );
};

type ToolProps = {
  title?: string;
  icon?: TFontawesomeIcon;
};

const Tool = ({ title = "Name", icon = faPlus }: ToolProps) => {
  return (
    <div className={styles.roomsContainer__toolContainer}>
      <IconButton iconSize={24} icon={icon} />
      <p className={styles.roomsContainer__toolName}>{title}</p>
    </div>
  );
};

export default Rooms;
