import React from "react";
import styles from "../Viewer.module.scss";
import { ContentFragment } from "@type/graphql";

const Document = (props: ContentFragment) => {
  const { url, type } = props;
  const isPDF = type === "application/pdf";

  return (
    <iframe
      className={styles.document}
      src={
        isPDF
          ? `${encodeURI(url || "")}#toolbar=0&navpanes=0`
          : `https://docs.google.com/gview?url=${encodeURI(url || "")}&embedded=true`
      }
    />
  );
};

export default Document;
