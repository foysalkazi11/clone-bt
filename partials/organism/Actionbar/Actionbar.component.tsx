import { faArrowLeft, faSearch } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

import styles from "./Actionbar.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";

interface ActionbarProps {
  /** To control the header for formview */
  isForm?: boolean;
  title?: string;
  onAdd?: () => void;
  onSearch?: () => void;
  onClose?: () => void;
  onSave?: () => void;
  onBack?: () => string;
  children?: React.ReactNode;
}
const Actionbar = (props: ActionbarProps) => {
  const { children, title, onBack, onSearch } = props;
  return (
    <header className={styles.header}>
      <h2>
        {onBack && (
          <Link href={onBack()}>
            <IconButton icon={faArrowLeft} className="mr-10" iconColor="primary" />
          </Link>
        )}
        {title}
      </h2>
      <div>
        {children}
        {onSearch && <IconButton icon={faSearch} size={30} className="ml-10" onClick={onSearch} />}
      </div>
    </header>
  );
};

export default Actionbar;
