import React from "react";
import styles from "./ToggleGridAndList.module.scss";
import Icon from "../Icon/Icon.component";
import { faBars, faTableCellsLarge } from "@fortawesome/pro-light-svg-icons";

type ToggleGridAndListProps = {
  showGridView: boolean;
  setShowGridView: React.Dispatch<React.SetStateAction<boolean>>;
};

const ToggleGridAndList = ({
  showGridView,
  setShowGridView,
}: ToggleGridAndListProps) => {
  return (
    <menu className={styles.toggle}>
      <li className={showGridView ? styles.active : ""}>
        <button onClick={() => setShowGridView(true)}>
          <Icon icon={faTableCellsLarge} size={16} />
        </button>
      </li>
      <li className={showGridView ? "" : styles.active}>
        <button onClick={() => setShowGridView(false)}>
          <Icon icon={faBars} />
        </button>
      </li>
    </menu>
  );
};

export default ToggleGridAndList;
