"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPenToSquare, faTimes } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import {
  MediaInfo,
  arrangeMetadataInfo,
} from "@atomic/templates/contents/partials/MediaRollOverInfo.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import MediaDetailsHeader from "../partials/header/MediaDetailsHeader.component";
import Tag from "../partials/tag/Tag.component";
import { SpaceAccessEnum } from "@type/graphql";

const ContentDetails = ({ params, searchParams }: PageProps) => {
  const { archiveId, mediaId } = params;
  const router = useRouter();
  const { toSpace } = useNavigation();
  const { media, mediaVersion, thumbnail, icon, userName, userImage } =
    useGetAMediaData(mediaId);
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const paramsMediaId = searchParams?.mediaId;

  const backRoute = toSpace(
    {
      page: "archive",
      extension: [archiveId],
      queryParams: paramsMediaId
        ? {
            [SearchParams.MEDIA_ID]: paramsMediaId,
          }
        : {},
    },
    isRoom,
    isMeetup,
  );
  const editRoute = toSpace(
    {
      page: "archive",
      extension: [archiveId, "edit", mediaId],
      queryParams: paramsMediaId
        ? {
            [SearchParams.MEDIA_ID]: paramsMediaId,
          }
        : {},
    },
    isRoom,
    isMeetup,
  );

  return (
    <div>
      <Actionbar onBack={() => backRoute} title="Details Info">
        {/* <Options
          className="mr-10"
          onEdit={() =>
            router.push(
              `${toSpace({ page: "archive", extension: [archiveId, "edit", mediaId] })}`,
            )
          }
        /> */}
        <IconButton
          variant="outline"
          icon={faPenToSquare}
          onClick={() => router.push(editRoute)}
        />
        {/* <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(
              `${toSpace({ page: "archive", extension: [archiveId] })}`,
            )
          }
        /> */}
      </Actionbar>
      <div>
        <MediaDetailsHeader
          icon={icon}
          thumbnail={thumbnail}
          name={media?.name || ""}
          userImage={userImage || ""}
          userName={userName || ""}
          isPrivate={mediaVersion?.access === SpaceAccessEnum.Private}
        />
        <div className={styles.mediaDetailsContainer}>
          <div>
            <h4 className={styles.mediaDetailsContainer__title}>Description</h4>
            <p className={styles.mediaDetailsContainer__descriptionBody}>
              {media?.description}
            </p>
          </div>
          {media?.tags && media?.tags?.length > 0 && (
            <div>
              <h4 className={styles.mediaDetailsContainer__title}>Tags</h4>
              <div className={styles.mediaDetailsContainer__tagsContainer}>
                {media?.tags?.map((tag, index) => <Tag key={tag} text={tag} />)}
              </div>
            </div>
          )}
          <div>
            <h4 className={styles.mediaDetailsContainer__title}>Pricing</h4>
            <div className={styles.mediaDetailsContainer__pricingContainer}>
              <Textfield label="Cost" readOnly value={media?.pricing?.cost} />
              <Textfield
                label="Discount"
                readOnly
                value={media?.pricing?.discount}
              />
            </div>
          </div>
          <div>
            <h4 className={styles.mediaDetailsContainer__title}>Properties</h4>
            <div>
              <MediaInfo info={arrangeMetadataInfo(media)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDetails;
