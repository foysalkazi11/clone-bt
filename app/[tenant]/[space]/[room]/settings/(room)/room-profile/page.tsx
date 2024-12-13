"use client";
import { useMutation } from "@apollo/client";
import { useRoom } from "context/Room.context";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { EDIT_ROOM, GET_ROOM } from "@graphql/room.graphql";
import React from "react";
import { faCircleUser } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const RoomProfile = () => {
  const { name, description, roomImage, discoveryImage, spaceId, slug } =
    useRoom();

  const [changeRoomSettings, { loading: editRoomLoading }] =
    useMutation(EDIT_ROOM);

  const updateProfileProps: ProfileSettingsProps = React.useMemo(
    () => ({
      name: name || "",
      description: description || "",
      image: { hash: roomImage?.hash || "", url: roomImage?.url || "" },
      discoveryImage: discoveryImage || "",
      updateProfile: async (value) => {
        await changeRoomSettings({
          variables: {
            input: {
              editId: slug,
              spaceId: spaceId?.slug || "",
              editableObject: {
                name: value.name,
                description: value.description,
                roomImage: {
                  imageHash: value.image.hash || "",
                  url: value.image.url || "",
                },
                discoveryImage: value.discoveryImage,
              },
            },
          },
          update: (cache, { data }) => {
            if (!data) return;
            cache.writeQuery({
              query: GET_ROOM,
              variables: {
                input: {
                  spaceId: spaceId?.slug,
                  spaceRoomId: slug,
                },
              },
              data: {
                getSpaceRoomById: {
                  ...data?.editASpaceRoom,
                },
              },
            });
          },
        });
      },
      profileUpdateLoading: editRoomLoading,
      headerTitle: "Room Profile",
      contentTitle: "About Room",
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      // changeRoomSettings,
      // description,
      // discoveryImage,
      // editRoomLoading,
      // name,
      // roomImage,
      // slug,
      // spaceId?.slug,
    ],
  );

  return (
    <SettingPageWrapper
      headerProps={{
        middleIcon: faCircleUser,
        middleText: updateProfileProps.headerTitle,
      }}
    >
      <ProfileSettings {...updateProfileProps} />
    </SettingPageWrapper>
  );
};

export default RoomProfile;
