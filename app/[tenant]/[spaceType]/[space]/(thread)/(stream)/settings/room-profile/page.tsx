"use client";
import { useMutation } from "@apollo/client";
import { useRoom } from "context/Room.context";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { EDIT_ROOM } from "@graphql/room.graphql";

const RoomProfile = () => {
  const { name, description, roomImage, discoveryImage, spaceId, slug } =
    useRoom();

  const [changeRoomSettings, { loading: editRoomLoading }] =
    useMutation(EDIT_ROOM);

  const updateProfileProps: ProfileSettingsProps = {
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
      });
    },
    profileUpdateLoading: editRoomLoading,
    headerTitle: "Room Profile",
    contentTitle: "About Room",
  };

  return <ProfileSettings {...updateProfileProps} />;
};

export default RoomProfile;
