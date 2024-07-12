"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { ContentsQuery, MediaDataType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import getImage from "utils/image/getImage";
import styles from "./page.module.scss";

const Comments = ({ params, searchParams }: PageProps) => {
  const { archiveId, commentsId } = params;
  console.log(archiveId, commentsId);
  const router = useRouter();
  const { toSpace } = useNavigation();

  const media: MediaDataType = {} as MediaDataType;

  return (
    <div>
      <Actionbar title="Comments">
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(`${toSpace({ page: "archive" })}/${archiveId}`)
          }
        />
      </Actionbar>
      <Header media={media} />
    </div>
  );
};

const Header = ({ media }: { media: MediaDataType }) => {
  // const { name, hash, type, url, mediaType } = media;
  //@ts-ignore
  // const { icon = "" } = getImage(media);

  return (
    <div className={styles.messagePanelHeader}>
      <Icon size={20}>{"unknown"}</Icon>
      <h6 className={styles.messagePanelHeader__title}>
        {media?.name || "The Title of media"}
      </h6>
    </div>
  );
};

export default Comments;
