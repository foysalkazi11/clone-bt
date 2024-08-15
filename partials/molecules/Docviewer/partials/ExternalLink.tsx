import React from "react";
import { ContentFragment } from "@type/graphql";

const ExternalLink = (props: ContentFragment) => {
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
