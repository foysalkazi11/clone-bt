import Icon from "@atomic/atoms/Icon/Icon.component";
import React from "react";
import { faArrowUpRightFromSquare } from "@fortawesome/pro-regular-svg-icons";
import styles from "../page.module.scss";

interface UnsupportedProps {
  message: string;
  url: string;
}
const ErrorDoc = (props: UnsupportedProps) => {
  const { message, url } = props;
  return (
    <div className={styles.error}>
      <img
        src="/assets/images/background/errorWebsite.png"
        alt="Error Loading Docs"
      />
      <h4>SORRY</h4>
      <p>The page could not be load. {message}</p>
      {/* <a target="_blank" href={url}>
        Try opening in browser <Icon icon={faArrowUpRightFromSquare} />
      </a> */}
    </div>
  );
};

export default ErrorDoc;
