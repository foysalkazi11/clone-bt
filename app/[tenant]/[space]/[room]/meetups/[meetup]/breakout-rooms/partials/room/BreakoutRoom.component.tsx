import Icon from "@atomic/atoms/Icon/Icon.component";
import styles from "./BreakoutRoom.module.scss";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { faBolt, faChevronRight } from "@fortawesome/pro-solid-svg-icons";
import {
  faDoorClosed,
  faDoorOpen,
  faEllipsisVertical,
  faMegaphone,
  faStopwatch,
  faUsers,
} from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";

const roomsMenu = [
  { title: "Open", icon: faDoorOpen, handler: () => {} },
  { title: "Close", icon: faDoorClosed, handler: () => {} },
  { title: "Announce", icon: faMegaphone, handler: () => {} },
];

const Room = () => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.cardContainer__titleBox}>
        <p className={styles.cardContainer__title}>Blending Demo Kitchen</p>
        <div className="flex">
          <Icon
            className="mr-2"
            size={16}
            icon={faBolt}
            color="var(--secondary)"
          />
          <Menu items={roomsMenu}>
            <Icon size={16} icon={faEllipsisVertical} />
          </Menu>
        </div>
      </div>
      <p className={styles.cardContainer__description}>
        Blending demonstrations are scheduled for the conference. Visit for
        replay if live demo is missed.
      </p>
      <div className={styles.cardContainer__infoBox}>
        <div className={styles.cardContainer__info}>
          <Icon size={16} icon={faStopwatch} />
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

export default Room;
