import React from "react";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import styles from "../Viewer.module.scss";
import { ContentFragment } from "../Viewer.component";
import getDateDistance from "utils/date/getDateDistance";
import getUserName from "utils/string/userName";
import { formatFileSize } from "utils/string/convertFileData";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faArrowDownLeftAndArrowUpRightToCenter,
  faCircleInfo,
  faCommentLines,
  faExpand,
  faInfo,
  faMagnifyingGlassMinus,
  faMagnifyingGlassPlus,
} from "@fortawesome/pro-light-svg-icons";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import { LinkTypeEnum } from "@type/graphql";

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
  const { createdAt, senderInfo, size, contentFrom } = content;
  const timestamp = (createdAt && getDateDistance(createdAt)) || "";
  const userName = getUserName(senderInfo) || "";
  const fileSize = formatFileSize(parseFloat(size || "0"));
  const params = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup !== "meetup";
  const details = toSpace(
    {
      page: "archive",
      extension: [(params?.archiveId as string) || "", "details", content?._id],
    },
    isRoom,
    isMeetup,
  );

  const commentsRoute = toSpace(
    {
      page: "archive",
      extension: [
        (params?.archiveId as string) || "",
        "comments",
        `${content?.linkType === LinkTypeEnum.Blog ? `blogId_${content?.blogId}` : `mediaId_${content?._id}`}`,
      ],
    },
    isRoom,
    isMeetup,
  );
  return (
    <div className={styles.toolbar}>
      <AvatarWithTimestamp
        timestamp={timestamp}
        userName={userName}
        image={senderInfo?.image || ""}
        fileSize={fileSize}
      />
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

      <div>
        {contentFrom === "archive" && (
          <div className="flex ai-center gap-20">
            <Icon
              className="pointer"
              onClick={() => router.push(details)}
              icon={faCircleInfo}
              size={18}
            />
            <Icon
              className="pointer"
              onClick={() => router.push(commentsRoute)}
              icon={faCommentLines}
              size={18}
            />
          </div>
        )}
      </div>
    </div>
  );
};

type AvatarWithTimestampProps = {
  image: string;
  userName: string;
  timestamp: string;
  fileSize: string;
  // onAvatarClick: (userId: string) => void;
  // senderInfo?: SenderInfo;
};
const AvatarWithTimestamp = ({
  image,
  userName,
  timestamp,
  fileSize,
}: AvatarWithTimestampProps) => {
  const isMobile = useMediaQuery("sm");
  return (
    <div className="flex ai-center gap-10">
      <Avatar
        src={image}
        size="2rem"
        userName={userName || ""}
        // avatarClick={() => onAvatarClick(senderInfo?._id || "")}
      />
      <span>
        {timestamp === "less than a minute" ? "Seconds ago" : timestamp}
      </span>
      <span>{fileSize}</span>
    </div>
  );
};

export default Image;
