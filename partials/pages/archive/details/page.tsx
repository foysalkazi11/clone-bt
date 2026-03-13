"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import useNavigation from "hooks/useNavigation";
import React, { use, useEffect, useState } from "react";
import styles from "./page.module.scss";
import { SpaceAccessEnum, MediaDataType } from "@type/graphql";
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

const MediaDetails = (props: AppPageProps) => {
  const params = props.params != null ? use(props.params) : ({} as Params);
  const searchParams = props.searchParams != null ? use(props.searchParams) : ({} as Record<string, string | string[] | undefined>);
  const shelfId = params.shelfId || searchParams.shelfId;
  const mediaId = params.mediaId || searchParams.mediaId;
  const defaultPanel = searchParams.defaultPanel;
  const [toggleTab, setToggleTab] = useState(defaultPanel !== "comments");
  const [isAccessView, setIsAccessView] = useState(false);
  const [accessType, setAccessType] = useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [participants, setParticipants] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const { onMediaUpdate: updateAMediaData, loading: mediaDateEditLoading } =
    useToUpdateMediaData();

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
            rightToggleHeading="Stream"
            headingStyle={{
              padding: "15px 5px",
            }}
          />
          {toggleTab ? (
            <MediaInlineEdit
              media={media as MediaDataType}
              shelfId={shelfId}
              mediaId={mediaId}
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
    </FormProvider>
  );
};

export default MediaDetails;
