import React, { useEffect, useRef, useState } from "react";
import { ContentFragment } from "@type/graphql";
import { GeneralViewerFooter } from "./ViewerFooter";
import Link from "next/link";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faArrowUpRightFromSquare } from "@fortawesome/pro-regular-svg-icons";
import styles from "../Viewer.module.scss";
import Loader from "@atomic/atoms/Loader/Loader.component";

const ExternalLink = (props: ContentFragment) => {
  const { name, url } = props;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [iframeError, setIframeError] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
      try {
        if (
          !iframeRef ||
          !iframeRef.current ||
          !iframeRef.current.contentWindow
        )
          return setIframeError(true);

        // Attempt to access iframe's content to detect failure
        const iframeSrc = iframeRef.current.contentWindow.location.href;

        // If the iframe content is 'about:blank', it's likely a security block
        if (iframeSrc === "about:blank") {
          setIframeError(true); // Set error state
        }
      } catch (e) {
        // Catch error if iframe access is blocked due to CORS or security policy
        setIsLoading(false);
        setIframeError(true);
      }
    }, 5000); // Check after 5 seconds

    // Cleanup timeout when component unmounts
    return () => clearTimeout(timeout);
  }, []);

  console.log(iframeError);

  if (isLoading) {
    return <Loader />;
  }

  return iframeError ? (
    <ErrorFrame url={url} />
  ) : (
    <iframe
      ref={iframeRef}
      src={url}
      title={name}
      width="100%"
      height="100%"
      allowFullScreen
      style={{ border: "none" }}
    />
  );
};

const ErrorFrame = (props: { url: string }) => {
  return (
    <div className={styles.link__error}>
      <img src="/background/errorWebsite.png" alt="Error Loading Website" />
      <h4>SORRY</h4>
      <p>The &lt;web page&gt; could not be load.</p>
      <a target="_blank" href={props.url}>
        Try opening in browser <Icon icon={faArrowUpRightFromSquare} />
      </a>
    </div>
  );
};

export default ExternalLink;
