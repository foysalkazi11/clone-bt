import { faTimes } from "@fortawesome/pro-light-svg-icons";
import React, { CSSProperties } from "react";

import styles from "./Chips.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

interface ChipProps {
  chip: string;
  removeHandler?: (id: string) => void;
  style?: CSSProperties;
}

export const Chip = (props: ChipProps) => {
  const { chip, removeHandler, style } = props;
  return (
    <div key={chip} className={styles.chip} style={style}>
      <span className={styles.chip__title}>{chip}</span>
      {removeHandler && (
        <IconButton
          icon={faTimes}
          size="1.0000rem"
          iconSize="0.6250rem"
          className={styles.chip__remove}
          onClick={() => removeHandler!(chip)}
        />
      )}
    </div>
  );
};

interface ChipsProps {
  chips: string[];
  removeHandler?: (id: string) => void;
  className?: string;
}

const Chips = (props: ChipsProps) => {
  const { chips, className, removeHandler } = props;
  return (
    <div className={`${styles.chips} ${className ? className : ""}`}>
      {chips?.map((chip, idx) => (
        <Chip key={idx} chip={chip} removeHandler={removeHandler} />
      ))}
    </div>
  );
};

export default Chips;
