import React from "react";
import { ContentFragment } from "@type/graphql";
import { GeneralViewerFooter } from "./ViewerFooter";

const ExternalLink = (props: ContentFragment) => {
  const { name, url } = props;
  return (
    <>
      <iframe
        src={url}
        title={name}
        width="100%"
        height="100%"
        allowFullScreen
        style={{ border: "none" }}
      />
      <GeneralViewerFooter content={props} />
    </>
  );
};

export default ExternalLink;
