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
      <p>The {placeholder} could not be loaded.</p>
      <a target="_blank" href={url} rel="noopener noreferrer">
        Try opening in browser <Icon icon={faArrowUpRightFromSquare} />
      </a>
    </div>
  );
};

const UnsupportedFileType = (props: UnsupportedProps) => {
  const { url, placeholder } = props;
  return (
    <div className={styles.link__error}>
      {/* <img
        src="/assets/images/background/errorWebsite.png"
        alt="Error Loading Website"
      /> */}
      <h4>SORRY</h4>
      <p>The {placeholder} could not be loaded.</p>
      <a target="_blank" href={url} rel="noopener noreferrer">
        Try opening in browser <Icon icon={faArrowUpRightFromSquare} />
      </a>
    </div>
  );
};

const AppIntegrationError = (props: UnsupportedProps) => {
  const { url, placeholder } = props;
  return (
    <div className={styles.centeredContainer}>
      <img
        src="/assets/images/background/cancelled-rocket.svg"
        alt="Error Loading Website"
        width={300}
        height={300}
      />
      <div>
        <h4 className={styles.errorTitle}>{placeholder} Integration Failed</h4>
        <p className={styles.errorMessage}>
          We couldn&apos;t connect to {placeholder}. Please try again later.
        </p>
      </div>
    </div>
  );
};

export { Unsupported, UnsupportedFileType, AppIntegrationError };
