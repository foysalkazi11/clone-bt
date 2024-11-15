"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import useNavigation from "hooks/useNavigation";
import React, { useState } from "react";
import styles from "./page.module.scss";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Button from "@atomic/atoms/Button/Button.component";
import MediaDetails from "./partials/details/MediaDetails.component";
import { z } from "zod";
import { SpaceAccessEnum } from "@type/graphql";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import getFileExtension, {
  fileNameWithoutExtension,
} from "utils/string/getFileExtension";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import MediaOptionsForEdit from "./partials/options/MediaOptions.component";
import { useMutation } from "@apollo/client";
import { EDIT_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import notification from "@atomic/atoms/Notification.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import MediaDetailsHeader from "../partials/header/MediaDetailsHeader.component";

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

const ContentEdit = ({ params, searchParams }: PageProps) => {
  const { archiveId, mediaId } = params;
  const { toSpace } = useNavigation();

  const [toggleTab, setToggleTab] = useState(true);
  const [accessType, setAccessType] = useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [participants, setParticipants] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);

  const { media, thumbnail, icon, userName, userImage } = useGetAMediaData(
    mediaId,
    setAccessType,
    setGroups,
  );
  const [updateAMediaData, { loading: mediaDateEditLoading }] =
    useMutation(EDIT_A_MEDIA_DATA);
  const router = useRouter();

  const methods = useForm({
    resolver: zodResolver(mediaEditSchema),
    defaultValues: React.useMemo(() => mediaEditDefault, []),
  });

  const onSubmit = async (values: TMediaEdit) => {
    const { tag, ...rest } = values;
    let name = values.name;
    if (media?.mediaType === "FILE" || media?.mediaType === "IMAGE") {
      name = name + "." + getFileExtension(media?.name || "") || "";
    }
    try {
      await updateAMediaData({
        variables: {
          input: {
            editId: mediaId,
            editableObject: {
              ...rest,
              name,
              access: accessType,
              users: participants.map((participant) => participant._id),
              groupIds: groups.map((group) => group._id),
              pricing: {
                currency: rest?.pricing?.currency || "USD",
                cost: rest?.pricing?.cost || 0,
                discount: rest?.pricing?.discount || 0,
              },
            },
          },
        },
      });

      notification("success", "Successfully updated");
    } catch (error) {
      console.error(error);
      notification("error", "Failed updated");
    }
  };

  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const paramsMediaId = searchParams?.mediaId;

  const backRoute = toSpace(
    {
      page: "archive",
      extension: [archiveId, "details", mediaId],
      queryParams: paramsMediaId
        ? {
            [SearchParams.MEDIA_ID]: paramsMediaId,
          }
        : {},
    },
    isRoom,
    isMeetup,
  );

  React.useEffect(() => {
    if (media) {
      methods.reset({
        name:
          media?.mediaType === "FILE" || media?.mediaType === "IMAGE"
            ? fileNameWithoutExtension(media?.name || "")
            : media?.name || "",
        description: media?.description || "",
        customThumbnail: media?.customThumbnail || "",
        access: media?.access as SpaceAccessEnum,
        tags: media?.tags || [],
        // groupIds: (media?.groupIds as string[] | undefined) || [],

        //@ts-ignore
        pricing: media?.pricing || {},
        tag: "",
      });
    }
  }, [media, methods]);

  return (
    <div>
      <Actionbar onBack={() => backRoute} title="Edit Info">
        {/* <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(
              `${toSpace({ page: "archive", extension: [archiveId, "details", mediaId] })}`,
            )
          }
        /> */}
      </Actionbar>
      <MediaDetailsHeader
        icon={icon}
        thumbnail={thumbnail}
        name={media?.name || ""}
        userImage={userImage || ""}
        userName={userName || ""}
      />
      <div className={styles.mediaEditContainer}>
        <ToggleCard
          noRoute
          toggler={toggleTab}
          setTogglerFunc={setToggleTab}
          leftToggleHeading="Details"
          rightToggleHeading="Options"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
        <FormProvider {...methods}>
          {/* <form onSubmit={methods.handleSubmit(onSubmit)}> </form> */}
          {toggleTab ? (
            <MediaDetails />
          ) : (
            <MediaOptionsForEdit
              mediaId={mediaId}
              accessTypeState={[accessType, setAccessType]}
              participantsState={[participants, setParticipants]}
              groupsState={[groups, setGroups]}
            />
          )}
        </FormProvider>

        <div className={styles.submitBtn}>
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
    </div>
  );
};

export default ContentEdit;
