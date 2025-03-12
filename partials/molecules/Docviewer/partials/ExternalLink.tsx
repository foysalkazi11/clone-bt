import React, { useEffect, useRef, useState } from "react";
import { ContentFragment } from "@type/graphql";
import Loader from "@atomic/atoms/Loader/Loader.component";
import { Unsupported } from "./Unsupported";
import { GeneralViewerFooter } from "./ViewerFooter";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faHome, faRotate } from "@fortawesome/pro-solid-svg-icons";
import { faArrowLeft, faArrowRight } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const ExternalLink = (content: ContentFragment) => {
  const { name, url, linkMetaData } = content;
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [history, setHistory] = useState<string[]>([url]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentUrl, setCurrentUrl] = useState(url);
  // console.log({ iframeRef: iframeRef.current?.contentWindow?.location });

  // Detect iframe navigation on load
  const handleIframeNavigation = () => {
    console.log("handleIframeNavigation");

    try {
      const newUrl = iframeRef.current?.contentWindow?.location.href;
      console.log({ newUrl });

      if (newUrl && newUrl !== currentUrl) {
        setHistory((prev) => [...prev.slice(0, currentIndex + 1), newUrl]);
        setCurrentIndex((prev) => prev + 1);
        setCurrentUrl(newUrl);
      }
    } catch (error) {
      console.warn(
        "Cross-origin restriction: Unable to track iframe navigation",
      );
    }
  };

  // useEffect(() => {
  //   const iframe = iframeRef.current;
  //   if (iframe) {
  //     iframe.onload = handleIframeNavigation;
  //   }
  // }, [currentIndex, history]);

  // Navigation handlers
  const handleHome = () => {
    setHistory([url]);
    setCurrentIndex(0);
    setCurrentUrl(url);
  };

  const handleRefresh = () =>
    iframeRef.current?.contentWindow?.location.reload();

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCurrentUrl(history[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentUrl(history[currentIndex + 1]);
    }
  };

  if (!url || !linkMetaData || !linkMetaData.canEmbed)
    return (
      <Unsupported
        url={content.url}
        placeholder={linkMetaData?.platform?.name || "Website"}
      />
    );
  return (
    <>
      <iframe
        // onLoad={(url) => {
        //   console.log(url);
        //   handleIframeNavigation();
        // }}
        ref={iframeRef}
        src={currentUrl}
        title="Embedded Website"
        width="100%"
        height="100%"
        allowFullScreen
        style={{ border: "none" }}
      />
      {/* <GeneralViewerFooter
        content={content}
        middlePortion={
          <div className="flex items-center gap-5">
            <Icon
              // variant="fade"
              className="pointer"
              onClick={handleHome}
              icon={faHome}
              size={18}
            />
            <IconButton
              variant="fade"
              className="pointer"
              onClick={handlePrevious}
              icon={faArrowLeft}
              size={32}
              iconSize={18}
              disabled={currentIndex <= 0}
            />
            <IconButton
              variant="fade"
              className="pointer"
              onClick={handleNext}
              icon={faArrowRight}
              size={32}
              iconSize={18}
              disabled={currentIndex >= history.length - 1}
            />
            <Icon
              // variant="fade"
              className="pointer"
              onClick={handleRefresh}
              icon={faRotate}
              size={18}
            />
          </div>
        }
      /> */}
    </>
  );
};

export default ExternalLink;
