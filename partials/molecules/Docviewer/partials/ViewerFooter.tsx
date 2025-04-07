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
import { usePanel } from "context/Panel.context";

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
        {content?.contentFrom === "archive" && <DetailsAndCommentsRoute />}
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
      <span className="text-sm">{timestamp}</span>
      {content.mediaType === MediaTypeEnum.Link ||
      content.mediaType === MediaTypeEnum.Blog ? null : size ? (
        <span className="text-xs">{fileSize}</span>
      ) : null}
    </div>
  );
};

export const DetailsAndCommentsRoute = () => {
  const router = useRouter();
  const { openPanel } = usePanel();
  const handleRoutesPanel = (params: string) => {
    router.replace(params);
    openPanel("right");
  };

  return (
    <div className="flex items-center gap-5">
      <IconButton
        onClick={() => handleRoutesPanel(`?panel=info`)}
        icon={faCircleInfo}
        size={20}
        iconSize={16}
      />
      <IconButton
        onClick={() => handleRoutesPanel(`?panel=comments`)}
        icon={faCommentLines}
        size={20}
        iconSize={16}
      />
    </div>
  );
};
