"use client";
import { useMutation } from "@apollo/client";
import { useRoom } from "context/Room.context";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { EDIT_ROOM, GET_ROOM } from "@graphql/room.graphql";
import React from "react";

const RoomProfile = () => {
  const { name, description, roomImage, discoveryImage, spaceId, slug } =
    useRoom();

  const [changeRoomSettings, { loading: editRoomLoading }] =
    useMutation(EDIT_ROOM);

  const updateProfileProps: ProfileSettingsProps = React.useMemo(
    () => ({
      name: name || "",
      description: description || "",
      image: roomImage || null,
      discoveryImage: discoveryImage || "",
      updateProfile: async (value) => {
        await changeRoomSettings({
          variables: {
            input: {
              editId: slug,
              spaceId: spaceId?.slug,
              editableObject: {
                name: value.name,
                description: value.description,
                roomImage: value.image,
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
    [
      changeRoomSettings,
      description,
      discoveryImage,
      editRoomLoading,
      name,
      roomImage,
      slug,
      spaceId?.slug,
    ],
  );

  return <ProfileSettings {...updateProfileProps} />;
};

export default RoomProfile;
