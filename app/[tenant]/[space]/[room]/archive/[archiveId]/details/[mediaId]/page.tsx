"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPenToSquare, faTimes } from "@fortawesome/pro-light-svg-icons";
import { GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import MediaDetailsHeader from "../../partials/header/MediaDetailsHeader.component";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { MediaDataType } from "@type/graphql";
import getUserName from "utils/string/userName";
import styles from "./page.module.scss";
import Tag from "../../partials/tag/Tag.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import getLocaleDateString from "utils/date/getLocaleDateString";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import { MediaInfo } from "@atomic/templates/contents/partials/MediaRollOverInfo.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";

const ContentDetails = ({ params, searchParams }: PageProps) => {
  const { archiveId, mediaId } = params;
  const router = useRouter();
  const { toSpace } = useNavigation();
  const { media, thumbnail, icon, userName, userImage, data, loading } =
    useGetAMediaData(mediaId);

  return (
    <div>
      <Actionbar
        onBack={() => `${toSpace({ page: "archive", extension: [archiveId] })}`}
        title="Details Info"
      >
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
          onClick={() =>
            router.push(
              `${toSpace({ page: "archive", extension: [archiveId, "edit", mediaId] })}`,
            )
          }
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
        />
        <div className={styles.mediaDetailsContainer}>
          <div>
            <h4 className={styles.mediaDetailsContainer__title}>Description</h4>
            <p className={styles.mediaDetailsContainer__descriptionBody}>
              {media?.description}
            </p>
          </div>
          <div>
            <h4 className={styles.mediaDetailsContainer__title}>Tags</h4>
            <div className={styles.mediaDetailsContainer__tagsContainer}>
              {media?.tags?.map((tag, index) => <Tag key={tag} text={tag} />)}
            </div>
          </div>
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
              <MediaInfo
                info={[
                  { location: media?.location || "" },
                  { Size: media?.size || "" },
                  {
                    Formate: capitalizeFirstLetter(
                      media?.mediaType?.toLowerCase() || "",
                    ),
                  },
                  {
                    "Date Added": getLocaleDateString(
                      new Date(data?.getAMediaData?.createdAt || ""),
                    ),
                  },
                  {
                    "Date Modified": getLocaleDateString(
                      new Date(
                        data?.getAMediaData?.modifiedAt ||
                          data?.getAMediaData?.createdAt ||
                          "",
                      ),
                    ),
                  },
                  {
                    "Date Created": getLocaleDateString(
                      new Date(data?.getAMediaData?.createdAt || ""),
                    ),
                  },
                  { "Added by": userName },
                  {
                    Access: capitalizeFirstLetter(
                      media?.access?.toLowerCase() || "",
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentDetails;
