import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { LinkTypeEnum, MediaTypeEnum } from "@type/graphql";
import React from "react";
import getDateDistance from "utils/date/getDateDistance";
import { formatFileSize } from "utils/string/convertFileData";
import getUserName from "utils/string/userName";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCircleInfo, faCommentLines } from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { ContentFragment } from "../Viewer.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";

import useNavigation from "hooks/useNavigation";

import styles from "../Viewer.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const ViewerFooter = ({ children }: { children: React.ReactNode }) => {
  return <div className={styles.toolbar}>{children}</div>;
};

export default ViewerFooter;

export const GeneralViewerFooter = ({
  content,
  middlePortion = <div></div>,
}: {
  middlePortion?: React.ReactNode;
  content: ContentFragment;
}) => {
  return (
    <ViewerFooter>
      <AvatarWithTimestamp {...content} />
      {middlePortion}
      <div>
        {content?.contentFrom === "archive" && (
          <DetailsAndCommentsRoute {...content} />
        )}
      </div>
    </ViewerFooter>
  );
};

export const AvatarWithTimestamp = (content: ContentFragment) => {
  const { createdAt, senderInfo, size } = content;
  const timestamp = (createdAt && getDateDistance(createdAt)) || "";
  const userName = getUserName(senderInfo) || "";
  const fileSize = formatFileSize(parseFloat(size || "0"));

  return (
    <div className="flex ai-center gap-10">
      <Avatar
        src={senderInfo?.image}
        size="2rem"
        userName={userName || ""}
        // avatarClick={() => onAvatarClick(senderInfo?._id || "")}
      />
      <span>{timestamp}</span>
      {content.mediaType === MediaTypeEnum.Link ||
      content.mediaType === MediaTypeEnum.Blog ? null : size ? (
        <span>{fileSize}</span>
      ) : null}
    </div>
  );
};

export const DetailsAndCommentsRoute = (content: ContentFragment) => {
  const router = useRouter();
  const params = useParams();
  const { toSpace } = useNavigation();

  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup !== "meetup";

  const details = toSpace(
    {
      page: "archive",
      extension: [(params?.archiveId as string) || "", "details", content?._id],
      queryParams: {
        [SearchParams.MEDIA_ID]: content?._id,
      },
    },
    isRoom,
    isMeetup,
  );

  console.log(details);

  const commentsRoute = toSpace(
    {
      page: "archive",
      extension: [
        (params?.archiveId as string) || "",
        "comments",
        `${content?.linkType === LinkTypeEnum.Blog ? `blogId_${content?.blogId}` : `mediaId_${content?._id}`}`,
      ],
      queryParams: {
        [SearchParams.MEDIA_ID]: content?._id,
      },
    },
    isRoom,
    isMeetup,
  );

  return (
    <div className="flex ai-center gap-20">
      <IconButton
        // className="pointer"
        onClick={() => router.push(details)}
        icon={faCircleInfo}
        size={20}
        iconSize={16}
      />
      <IconButton
        // className="pointer"
        onClick={() => router.push(commentsRoute)}
        icon={faCommentLines}
        size={20}
        iconSize={16}
      />
    </div>
  );
};
