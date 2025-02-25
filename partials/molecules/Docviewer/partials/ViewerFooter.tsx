import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { LinkTypeEnum, MediaTypeEnum } from "@type/graphql";
import React from "react";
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
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";

export const GeneralViewerFooter = ({
  content,
  middlePortion = <div></div>,
}: {
  middlePortion?: React.ReactNode;
  content: ContentFragment;
}) => {
  return (
    <div className={styles.toolbar}>
      <AvatarWithTimestamp {...content} />
      {middlePortion}
      <div>
        {content?.contentFrom === "archive" && (
          <DetailsAndCommentsRoute {...content} />
        )}
      </div>
    </div>
  );
};

export const AvatarWithTimestamp = (content: ContentFragment) => {
  const { createdAt, senderInfo, size } = content;
  const timestamp = (createdAt && getDateAgo(parseISO(createdAt))) || "";
  const userName = getUserName(senderInfo) || "";
  const fileSize = formatFileSize(parseFloat(size || "0"));

  return (
    <div className="flex items-center gap-2">
      <Avatar
        src={senderInfo?.image}
        size="1.2500rem"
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

// http://localhost:3000/blending101/fruit/archive/6789898c11ccdaf9b975527a?mediaId=6797656cf8c1508383021ea4
export const DetailsAndCommentsRoute = (content: ContentFragment) => {
  const router = useRouter();
  const params = useParams();
  const { toSpace } = useNavigation();

  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup !== "meetup";

  const details = toSpace(
    {
      page: "archive",
      extension: [
        (params?.archiveId as string) || "",
        "details",
        content?.versionId!,
      ],
      queryParams: {
        [SearchParams.MEDIA_ID]: content?.versionId!,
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
        [SearchParams.MEDIA_ID]: content?.versionId!,
      },
    },
    isRoom,
    isMeetup,
  );

  return (
    <div className="flex items-center gap-5">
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
