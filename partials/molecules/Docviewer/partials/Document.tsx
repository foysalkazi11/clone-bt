import { TFile } from "@atomic/molecules/Post/partials/File";
import React from "react";
import styles from "../Viewer.module.scss";

const Document = ({ file }: { file: TFile }) => {
  // console.log(
  //   `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURI(file.url || "")}`,
  // );

  return (
    <iframe
      className={styles.document}
      // src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURI(file.url || "")}`}
      src={`https://docs.google.com/gview?url=${encodeURI(file.url || "")}&embedded=true`}
    />
  );
};

export default Document;
