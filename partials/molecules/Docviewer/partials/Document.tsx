import React from "react";
import styles from "../Viewer.module.scss";
import { ContentMedia } from "../Viewer.component";

const Document = (props: ContentMedia) => {
  const { url } = props;
  return (
    <iframe
      className={styles.document}
      src={`https://docs.google.com/gview?url=${encodeURI(url || "")}&embedded=true`}
    />
  );
};

export default Document;
