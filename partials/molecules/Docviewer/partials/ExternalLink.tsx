import React, { useEffect, useRef, useState } from "react";
import { ContentFragment } from "@type/graphql";
import Loader from "@atomic/atoms/Loader/Loader.component";
import {Unsupported} from "./Unsupported";

const ExternalLink = (props: ContentFragment) => {
  const { name, url, linkMetaData } = props;

  if (!url || !linkMetaData || !linkMetaData.canEmbed)
    return (
      <Unsupported
        url={props.url}
        placeholder={linkMetaData?.platform?.name || "Website"}
      />
    );

  return (
    <iframe
      src={url}
      title={name}
      width="100%"
      height="100%"
      allowFullScreen
      style={{ border: "none" }}
    />
  );
};

export default ExternalLink;
