"use client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPenToSquare, faTimes } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { SpaceAccessEnum } from "@type/graphql";
import {
  MediaInfo,
  getMediaMetadata,
} from "@atomic/organism/MediaInfo/MediaInfo.organism";
import MediaDetailsHeader from "@atomic/pages/archive/partials/header/MediaDetailsHeader.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import Tag from "@atomic/pages/archive/partials/tag/Tag.component";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

import MediaComments from "@atomic/pages/archive/comments/page";
import Comments from "./partials/Comments";
import { faEdit } from "@fortawesome/pro-regular-svg-icons";
import routes from "routes";

const MediaDetails = ({ params, searchParams }: PageProps) => {
  const panelType = searchParams.panel;
  const archiveId = params.archiveId || searchParams.archiveId;
  const mediaId = params.mediaId || searchParams.mediaId;

  console.log(archiveId, mediaId);

  const navigate = useNavigation();
  const { media, mediaVersion, thumbnail, icon, userName, userImage } =
    useGetAMediaData(mediaId);
  return (
    <Fragment>
      <Actionbar title="Media">
        <IconButton
          icon={faEdit}
          variant="outline"
          onClick={() =>
            navigate.push(
              navigate.toSpace({
                keepContext: true,
                keepConversationContext: true,
                page: routes.library.shelves,
                extension: [archiveId, "media", mediaId, "edit"],
              }),
            )
          }
        />
      </Actionbar>
      <Tabs
        centered
        ariaLabel="Media details"
        initialTab={panelType === "comments" ? 1 : 0}
        layout={
          <MediaDetailsHeader
            icon={icon}
            thumbnail={thumbnail}
            name={media?.name || ""}
            userImage={userImage || ""}
            userName={userName || ""}
            isPrivate={mediaVersion?.access === SpaceAccessEnum.Private}
          />
        }
        tabs={[
          {
            label: "Info",
            content: (
              <div>
                <div className={styles.mediaDetailsContainer}>
                  <div>
                    <h4 className={styles.mediaDetailsContainer__title}>
                      Description
                    </h4>
                    <p
                      className={styles.mediaDetailsContainer__descriptionBody}
                    >
                      {media?.description}
                    </p>
                  </div>
                  {media?.tags && media?.tags?.length > 0 && (
                    <div>
                      <h4 className={styles.mediaDetailsContainer__title}>
                        Tags
                      </h4>
                      <div
                        className={styles.mediaDetailsContainer__tagsContainer}
                      >
                        {media?.tags?.map((tag, index) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <h4 className={styles.mediaDetailsContainer__title}>
                      Pricing
                    </h4>
                    <div
                      className={styles.mediaDetailsContainer__pricingContainer}
                    >
                      <Textfield
                        label="Cost"
                        readOnly
                        value={media?.pricing?.cost}
                      />
                      <Textfield
                        label="Discount"
                        readOnly
                        value={media?.pricing?.discount}
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className={styles.mediaDetailsContainer__title}>
                      Properties
                    </h4>
                    <div>
                      <MediaInfo info={getMediaMetadata(media)} />
                    </div>
                  </div>
                </div>
              </div>
            ),
          },
          {
            label: "Comments",
            content: (
              <Comments
                version={media?._id || ""}
                mediaName={media?.name || ""}
              />
            ),
          },
        ]}
      />
    </Fragment>
  );
};

export default MediaDetails;
