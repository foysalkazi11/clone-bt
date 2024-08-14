import React from "react";
import { ContentMedia } from "../Viewer.component";

const ExternalLink = (props: ContentMedia) => {
  const { name, url } = props;
  return (
    <iframe
      src={"https://tillcarlos.com/install-docmost/?ref=dailydev"}
      title={name}
      width="100%"
      height="100%"
      allowFullScreen
      style={{ border: "none" }}
    />
  );
};

export default ExternalLink;
