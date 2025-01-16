import React, { Fragment } from "react";

import styles from "./Headline.module.scss";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

interface HeadlineProps {
  title: string;
  icon: TFontawesomeIcon;
  className?: string;
  rightSide?: React.ReactNode;
  containerStyle?: React.CSSProperties;
}
const Headline = (props: HeadlineProps) => {
  const { icon, title, className, rightSide = "", containerStyle = {} } = props;
  const isMd = useMediaQuery("md");
  return (
    <header className={styles.headlineContainer} style={containerStyle}>
      <div className={[styles.headline, className].join(" ")}>
        <IconButton
          icon={icon}
          size={isMd ? 40 : 50}
          iconSize={isMd ? 24 : 30}
          variant="primary"
        />
        <h1>{title}</h1>
      </div>
      {rightSide}
    </header>
  );
};

export default Headline;
