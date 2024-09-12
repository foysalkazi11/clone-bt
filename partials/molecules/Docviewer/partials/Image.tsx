import React from "react";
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
  const [offsetX, setOffsetX] = React.useState(0);
  const [offsetY, setOffsetY] = React.useState(0);
  const [isFullScreen, setIsFullScreen] = React.useState(false);
  const imageRef = React.useRef<HTMLImageElement>(null);
  const [position, setPosition] = React.useState({ x: 0, y: 0 });

  const handleZoomIn = () => setZoom((prev) => prev * 1.2);
  const handleZoomOut = () =>
    setZoom((prev) => (prev / 1.2 < 1 ? 1 : prev / 1.2));

  const handleFullScreen = () => {
    setIsFullScreen(true);
    // if (imageRef?.current?.requestFullscreen) {
    //   imageRef.current.requestFullscreen();
    //   setIsFullScreen(true);
    // }
  };

  const handleNormalView = () => {
    setIsFullScreen(false);
    setZoom(1);
    // if (document?.exitFullscreen && isFullScreen) {
    //   document?.exitFullscreen();
    //   setIsFullScreen(false);
    // }
  };

  // useEffect(() => {
  //   const image = imageRef.current;
  //   let isDragging = false;
  //   let prevPosition = { x: 0, y: 0 };
  //   // mouse down event handler for start image drag
  //   const handleMouseDown = (e: MouseEvent) => {
  //     isDragging = true;
  //     prevPosition = { x: e.clientX, y: e.clientY };
  //   };

  //   // mouse move event handler for drag image

  //   const handleMouseMove = (e: MouseEvent) => {
  //     if (isDragging) {
  //       const dx = e.clientX - prevPosition.x;
  //       const dy = e.clientY - prevPosition.y;
  //       setPosition({
  //         x: position.x + dx,
  //         y: position.y + dy,
  //       });
  //       prevPosition = { x: e.clientX, y: e.clientY };
  //     }
  //   };
  //   // mouse up event handler for end image drag
  //   const handleMouseUp = () => {
  //     isDragging = false;
  //   };

  //   // add event listeners
  //   imageRef.current?.addEventListener("mousedown", handleMouseDown);
  //   document.addEventListener("mousemove", handleMouseMove);
  //   document.addEventListener("mouseup", handleMouseUp);

  //   return () => {
  //     // remove event listeners
  //     imageRef.current?.removeEventListener("mousedown", handleMouseDown);
  //     document.removeEventListener("mousemove", handleMouseMove);
  //     document.removeEventListener("mouseup", handleMouseUp);
  //   };
  // }, [imageRef, zoom]);
  return (
    <div className={styles.imageWrapper}>
      <img
        //onClick={handleZoomIn} // Click to zoom in
        src={url}
        alt={name}
        className={styles.image}
        ref={imageRef}
        style={{
          transform: `scale(${zoom}) translate(${position.x}px, ${position.y}px)`,
          maxWidth: isFullScreen ? "100%" : "fit-content",
        }}
      />
      <ImageToolBar
        handleFullScreen={handleFullScreen}
        handleNormalView={handleNormalView}
        handleZoomIn={handleZoomIn}
        handleZoomOut={handleZoomOut}
        content={content}
      />
    </div>
  );
};

type ImageToolBarProps = {
  handleZoomIn: () => void;
  handleZoomOut: () => void;
  handleFullScreen: () => void;
  handleNormalView: () => void;
  imageInfo?: any;
  content: ContentFragment;
};

const ImageToolBar = ({
  handleFullScreen,
  handleNormalView,
  handleZoomIn,
  handleZoomOut,
  content,
}: ImageToolBarProps) => {
  return (
    <GeneralViewerFooter
      content={content}
      middlePortion={
        <div className="flex ai-center gap-20">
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
        </div>
      }
    />
  );
};

export default Image;
