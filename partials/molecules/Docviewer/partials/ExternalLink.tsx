import React, { useEffect, useRef, useState } from "react";
import { ContentFragment } from "@type/graphql";
import Loader from "@atomic/atoms/Loader/Loader.component";
import Unsupported from "./Unsupported";

const ExternalLink = (props: ContentFragment) => {
  const { name, url } = props;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);
  const [isEmbeddable, setIsEmbeddable] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkEmbeddable = () => {
      const iframe = document.createElement("iframe");
      iframe.style.display = "none";

      const timeoutId = setTimeout(() => {
        setError("Request timed out");
        document.body.removeChild(iframe);
      }, 5000);

      iframe.onload = () => {
        clearTimeout(timeoutId);
        try {
          // Attempt to access iframe content
          const _ = iframe?.contentWindow!.location.href;
          setIsEmbeddable(true);
          setError(null);
        } catch (e) {
          setIsEmbeddable(false);
          setError(
            "This website cannot be embedded due to security restrictions",
          );
        } finally {
          document.body.removeChild(iframe);
        }
      };

      iframe.onerror = () => {
        clearTimeout(timeoutId);
        document.body.removeChild(iframe);
        setIsEmbeddable(false);
        setError("Failed to load the website");
      };

      iframe.src = url;
      document.body.appendChild(iframe);
    };

    if (url) {
      checkEmbeddable();
    }

    return () => {
      // Cleanup any iframes on unmount
      const testIframe = document.querySelector(
        'iframe[style="display: none;"]',
      );
      if (testIframe) {
        document.body.removeChild(testIframe);
      }
    };
  }, [url]);
  console.log(isEmbeddable);

  if (isEmbeddable === null) {
    return <Loader />;
  }

  if (!isEmbeddable) {
    return <Unsupported url={url} placeholder="opened website" />;
  }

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
