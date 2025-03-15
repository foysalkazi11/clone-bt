import React, { Fragment } from "react";
import styles from "../Viewer.module.scss";
import { ContentFragment } from "../Viewer.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faArrowDownLeftAndArrowUpRightToCenter,
  faExpand,
  faMagnifyingGlassMinus,
  faMagnifyingGlassPlus,
} from "@fortawesome/pro-light-svg-icons";

import { GeneralViewerFooter } from "./ViewerFooter";

const Image = (content: ContentFragment) => {
  const { url, name } = content;
  const [zoom, setZoom] = React.useState(1);
  const [isFullScreen, setIsFullScreen] = React.useState(false);
  const imageRef = React.useRef<HTMLImageElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleZoomIn = () => setZoom((prev) => prev * 1.2);
  const handleZoomOut = () =>
    setZoom((prev) => (prev / 1.2 < 1 ? 1 : prev / 1.2));

  const handleFullScreen = () => {
    setIsFullScreen(true);
  };

  const handleNormalView = () => {
    setIsFullScreen(false);
    setZoom(1);
  };

  // Calculate the zoom percentage
  const zoomPercentage = Math.round(zoom * 100);
  return (
    <Fragment>
      <div className={styles.imageWrapper}>
        <img
          src={url}
          alt={name}
          className={styles.image}
          ref={imageRef}
          style={{
            transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`,
            maxWidth: isFullScreen ? "100%" : "fit-content",
            width: "100%",
          }}
        />
      </div>
      {/* <ImageToolBar
        handleFullScreen={handleFullScreen}
        handleNormalView={handleNormalView}
        handleZoomIn={handleZoomIn}
        handleZoomOut={handleZoomOut}
        content={content}
        zoomPercentage={zoomPercentage}
      /> */}
    </Fragment>
  );
};

type ImageToolBarProps = {
  handleZoomIn: () => void;
  handleZoomOut: () => void;
  handleFullScreen: () => void;
  handleNormalView: () => void;
  imageInfo?: any;
  content: ContentFragment;
  zoomPercentage: number;
};

const ImageToolBar = ({
  handleFullScreen,
  handleNormalView,
  handleZoomIn,
  handleZoomOut,
  content,
  zoomPercentage,
}: ImageToolBarProps) => {
  return (
    <GeneralViewerFooter
      content={content}
      middlePortion={
        <div className="flex items-center gap-5">
          <Icon
            className="pointer"
            onClick={handleFullScreen}
            icon={faExpand}
            size={18}
          />
          <Icon
            className="pointer"
            onClick={handleZoomIn}
            icon={faMagnifyingGlassPlus}
            size={18}
          />
          <Icon
            className="pointer"
            onClick={handleZoomOut}
            icon={faMagnifyingGlassMinus}
            size={18}
          />
          <Icon
            className="pointer"
            onClick={handleNormalView}
            icon={faArrowDownLeftAndArrowUpRightToCenter}
            size={18}
          />

          {/* Display the zoom percentage */}
          <span className={styles.imageZoomPercent}>{zoomPercentage}%</span>
        </div>
      }
    />
  );
};

export default Image;
