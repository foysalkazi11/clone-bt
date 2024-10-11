import React, { useEffect, useRef, useState } from "react";
import { ContentFragment } from "@type/graphql";
import Loader from "@atomic/atoms/Loader/Loader.component";
import Unsupported from "./Unsupported";

const ExternalLink = (props: ContentFragment) => {
  const { name, url } = props;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);

  // useEffect(() => {
  //   let timeoutId: NodeJS.Timeout;

  //   const checkIframeLoaded = () => {
  //     if (iframeRef.current) {
  //       try {
  //         // Check if we can access the iframe's content
  //         const iframeDoc =
  //           iframeRef.current.contentDocument ||
  //           iframeRef.current.contentWindow?.document;
  //         if (iframeDoc && iframeDoc.readyState === "complete") {
  //           setIsLoading(false);
  //           return;
  //         }
  //       } catch (e) {
  //         // If we can't access the iframe's content, it might be due to CORS restrictions
  //         // In this case, we'll assume it loaded successfully
  //         setIsLoading(false);
  //         return;
  //       }
  //     }

  //     // If we haven't returned yet, schedule another check
  //     timeoutId = setTimeout(checkIframeLoaded, 100);
  //   };

  //   // Start checking
  //   checkIframeLoaded();

  //   // Set a maximum timeout (e.g., 10 seconds)
  //   const maxTimeout = setTimeout(() => {
  //     setIsLoading(false);
  //     setIframeError(true);
  //   }, 30000);

  //   return () => {
  //     clearTimeout(timeoutId);
  //     clearTimeout(maxTimeout);
  //   };
  // }, [url]);

  // const handleIframeLoad = () => {
  //   setIsLoading(false);
  // };

  // const handleIframeError = () => {
  //   setIsLoading(false);
  //   setIframeError(true);
  // };

  // if (isLoading) {
  //   return <Loader />;
  // }

  return (
    <iframe
      ref={iframeRef}
      src={url}
      title={name}
      width="100%"
      height="100%"
      allowFullScreen
      style={{ border: "none" }}
      // onLoad={handleIframeLoad}
      // onError={handleIframeError}
    />
  );
};

export default ExternalLink;
