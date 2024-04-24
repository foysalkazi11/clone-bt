import React, { Fragment } from "react";

import styles from "./Headline.module.scss";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";

interface HeadlineProps {
  title: string;
  icon: IconDefinition;
  className?: string;
  rightSide?: React.ReactNode;
  containerStyle?: React.CSSProperties;
}
const Headline = (props: HeadlineProps) => {
  const { icon, title, className, rightSide = "", containerStyle = {} } = props;
  return (
    <header className={styles.headlineContainer} style={containerStyle}>
      <div className={[styles.headline, className].join(" ")}>
        <IconButton icon={icon} size={50} iconSize={30} variant="primary" />
        <h1>{title}</h1>
      </div>
      {rightSide}
    </header>
  );
};

export default Headline;
