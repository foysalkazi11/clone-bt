import Icon from "@atomic/atoms/Icon/Icon.component";
import React from "react";
import { faArrowUpRightFromSquare } from "@fortawesome/pro-regular-svg-icons";
import styles from "../Viewer.module.scss";

interface UnsupportedProps {
  placeholder: string;
  url: string;
}
const Unsupported = (props: UnsupportedProps) => {
  const { url, placeholder } = props;
  return (
    <div className={styles.link__error}>
      <img
        src="/assets/images/background/errorWebsite.png"
        alt="Error Loading Website"
      />
      <h4>SORRY</h4>
      <p>The {placeholder} could not be load.</p>
      <a target="_blank" href={url}>
        Try opening in browser <Icon icon={faArrowUpRightFromSquare} />
      </a>
    </div>
  );
};

export default Unsupported;
