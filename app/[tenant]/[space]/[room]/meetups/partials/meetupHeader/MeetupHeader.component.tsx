import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faArrowLeft } from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import styles from "./MeetupHeader.module.scss";

type MeetupHeaderProps = {
  title: string;
  onBack?: () => void;
};
const MeetupHeader = ({ title = "", onBack = () => {} }: MeetupHeaderProps) => {
  return (
    <header className={styles.header}>
      <h2>
        <IconButton
          icon={faArrowLeft}
          size={32}
          className="mr-10"
          onClick={onBack}
          variant="outline"
        />

        {title}
      </h2>
      {/* {middle} */}
    </header>
  );
};

export default MeetupHeader;
