"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { ContentsQuery, MediaDataType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React, { SetStateAction } from "react";
import getImage from "utils/image/getImage";
import styles from "./page.module.scss";
import StarRating from "@atomic/atoms/starRating/StarRating";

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
      <UserRating />
      <div className={styles.messagePanelContainer}>
        {/* <MessagePanel /> */}
      </div>
    </div>
  );
};

const SingleMessage = () => {};

type UserRatingProps = {
  userName?: string;
  rating?: number;
  setRating?: Dispatch<SetStateAction<number>>;
  isAbleToSetRating?: boolean;
};

const UserRating = ({
  userName = "Gabriel Braun",
  rating = 0,
  setRating = () => {},
  isAbleToSetRating = true,
}: UserRatingProps) => {
  return (
    <div className={styles.userRatingContainer}>
      <p className={styles.userRatingContainer__ratingBy}>Rating By : </p>
      <p className={styles.userRatingContainer__username}>{userName} </p>
      <StarRating rating={rating} setRating={setRating} />
    </div>
  );
};

const Header = ({ media }: { media: MediaDataType }) => {
  // const { name, hash, type, url, mediaType } = media;
  //@ts-ignore
  // const { icon = "" } = getImage(media);

  return (
    <div className={styles.messagePanelHeader}>
      <Icon size={34}>{"word-92"}</Icon>
      <h6 className={styles.messagePanelHeader__title}>
        {media?.name || "The Title of media"}
      </h6>
    </div>
  );
};

export default Comments;
