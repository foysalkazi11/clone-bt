import React from "react";
import styles from "../Viewer.module.scss";
import { ContentFragment } from "@type/graphql";
import { GeneralViewerFooter } from "./ViewerFooter";

const Document = (props: ContentFragment) => {
  const { url } = props;
  return (
    <>
      <iframe
        className={styles.document}
        src={`https://docs.google.com/gview?url=${encodeURI(url || "")}&embedded=true`}
      />

      <GeneralViewerFooter content={props} />
    </>
  );
};

export default Document;
