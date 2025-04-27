"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import useNavigation from "hooks/useNavigation";
import React, { useEffect, useState } from "react";
import styles from "./page.module.scss";
import { SpaceAccessEnum } from "@type/graphql";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import Comments from "./partials/Comments";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MediaInlineEdit from "./partials/MediaInlineEdit.component";
import MediaOptionsForEdit from "../edit/partials/options/MediaOptions.component";
import useToUpdateMediaData from "hooks/api/useToUpdateMediaData";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import getFileExtension from "utils/string/getFileExtension";
import Button from "@atomic/ui/button/default/Button.component";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";

const mediaEditSchema = z.object({
  name: z.string().optional(), // Make optional
  description: z.string().optional(), // Make optional
  customThumbnail: z.string().optional(), // Make optional
  access: z.nativeEnum(SpaceAccessEnum).optional(), // Make optional
  tag: z.string().optional(), // Make optional
  tags: z.array(z.string()).optional(), // Make optional
  groupIds: z.array(z.string()).optional(), // Make optional
  pricing: z.object({
    cost: z.coerce.number().optional(), // Make optional
    currency: z.string().optional(), // Make optional
    discount: z.coerce.number().optional(), // Make optional
  }),
});
type TMediaEdit = z.infer<typeof mediaEditSchema>;
const mediaEditDefault: TMediaEdit = {
  name: "",
  description: "",
  customThumbnail: "",
  tag: "",
  access: SpaceAccessEnum.Public,
  tags: [],
  groupIds: [],
  pricing: {
    cost: 0,
    currency: "USD",
    discount: 0,
  },
};

const MediaDetails = ({ params, searchParams }: PageProps) => {
  const panelType = searchParams.panel;
  const archiveId = params.archiveId || searchParams.archiveId;
  const mediaId = params.mediaId || searchParams.mediaId;
  const [toggleTab, setToggleTab] = useState(true);
  const [isAccessView, setIsAccessView] = useState(false);
  const [accessType, setAccessType] = useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [participants, setParticipants] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const { onMediaUpdate: updateAMediaData, loading: mediaDateEditLoading } =
    useToUpdateMediaData();
  console.log(archiveId, mediaId);

  const methods = useForm({
    resolver: zodResolver(mediaEditSchema),
    defaultValues: React.useMemo(() => mediaEditDefault, []),
  });
  const navigate = useNavigation();
  const { media, mediaVersion, thumbnail, icon, userName, userImage } =
    useGetAMediaData(mediaId);

  const onSubmit = async (values: TMediaEdit) => {
    const { tag, ...rest } = values;
    let name = values.name;
    if (media?.mediaType === "FILE" || media?.mediaType === "IMAGE") {
      name = name + "." + getFileExtension(media?.name || "") || "";
    }
    try {
      await updateAMediaData({
        editId: mediaId,
        editableObject: {
          access: accessType,
          users: participants.map((participant) => participant._id),
          groupIds: groups.map((group) => group._id),
          pricing: {
            currency: rest?.pricing?.currency || "USD",
            cost: rest?.pricing?.cost || 0,
            discount: rest?.pricing?.discount || 0,
          },
        },
      });

      //  notification("success", "Successfully updated");
    } catch (error) {
      console.error(error);
      //  notification("error", "Failed updated");
    }
  };

  useEffect(() => {
    if (media) {
      methods.reset({
        name: media?.name || "",
        description: media?.description || "",
        customThumbnail: media?.customThumbnail || "",
        access: mediaVersion?.access as SpaceAccessEnum,
        tags: media?.tags || [],
        //@ts-ignore
        pricing: media?.pricing || {},
        tag: "",
      });
    }
  }, [media, mediaVersion?.access, methods]);

  return (
    <FormProvider {...methods}>
      <Actionbar
        onCustomBack={isAccessView ? () => setIsAccessView(false) : undefined}
        title={isAccessView ? "Access" : "About"}
      >
        {/* <IconButton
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
        /> */}
      </Actionbar>

      {isAccessView ? (
        <div className={styles.mediaDetailsContainer}>
          <MediaOptionsForEdit
            mediaId={mediaId}
            accessTypeState={[accessType, setAccessType]}
            participantsState={[participants, setParticipants]}
            groupsState={[groups, setGroups]}
          />
          <div className="pt-2 text-center">
            <Button
              type="submit"
              align="center"
              variant="contained"
              color="secondary"
              width={220}
              disabled={mediaDateEditLoading}
              onClick={methods.handleSubmit(onSubmit)}
            >
              {mediaDateEditLoading ? <Spinner size={24} /> : "Save"}
            </Button>
          </div>
        </div>
      ) : (
        <>
          <ToggleCard
            noRoute
            toggler={toggleTab}
            setTogglerFunc={setToggleTab}
            leftToggleHeading="Details"
            rightToggleHeading="Comments"
            headingStyle={{
              padding: "15px 5px",
            }}
          />
          {toggleTab ? (
            <MediaInlineEdit
              media={media}
              thumbnail={thumbnail}
              setIsAccessView={setIsAccessView}
            />
          ) : (
            <Comments
              version={media?._id || ""}
              mediaName={media?.name || ""}
            />
          )}
        </>
      )}

      {/* <Tabs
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
      /> */}
    </FormProvider>
  );
};

export default MediaDetails;
