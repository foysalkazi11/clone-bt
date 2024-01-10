import { faSave } from "@fortawesome/pro-light-svg-icons";
import { faPlus, faSearch, faTimes } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

import styles from "./Actionbar.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

interface ActionbarProps {
  /** To control the header for formview */
  isForm?: boolean;
  title?: string;
  onAdd?: () => void;
  onSearch?: () => void;
  onClose?: () => void;
  onSave?: () => void;
  children?: React.ReactNode;
}
const Actionbar = (props: ActionbarProps) => {
  const { children, title, onAdd, onSearch, onSave, onClose } = props;
  return (
    <header className={styles.header}>
      <h2>{title}</h2>
      <div>
        {onSearch && <IconButton icon={faSearch} size={30} className="mr-10" onClick={onSearch} />}
        {children}
      </div>
    </header>
  );
};

export default Actionbar;
