"use client";
import { useMutation } from "@apollo/client";
import { useRoom } from "context/Room.context";
import ProfileSettings, {
  ProfileSettingsProps,
  TEditableObject,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { DELETE_ROOM, EDIT_ROOM, GET_ROOM } from "@graphql/room.graphql";
import React, { useState } from "react";
import { faCircleUser } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import RoleAccessSettings from "../../(hub)/tenant/partials/integrations/RoleAccessSettings.component";

const Menu = ["Profile", "Roles"] as const;

const RoomProfile = () => {
  const { name, description, roomImage, discoveryImage, spaceId, slug, _id } =
    useRoom();

  const [changeRoomSettings, { loading: editRoomLoading }] =
    useMutation(EDIT_ROOM);

  const [deleteRoom, { loading: deleteRoomLoading }] = useMutation(DELETE_ROOM);
  const router = useRouter();
  const navigate = useNavigation();
  const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("Profile");
  const onDeleteRoom = React.useCallback(async () => {
    try {
      await deleteRoom({
        variables: {
          input: {
            spaceId: spaceId?.slug,
            spaceRoomId: _id,
          },
        },
        update: (cache) => {
          cache.evict({ id: `SpaceRoomPopulated:${_id}` });
        },
      });
      router.push(
        navigate.toSpace({
          page: routes.library.rooms,
        }),
      );
    } catch (error) {
      console.log(error);
    }
  }, [_id, deleteRoom, navigate, router, spaceId?.slug]);

  const handleChangeRoomSettings = React.useCallback(
    async (value: TEditableObject) => {
      try {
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
      } catch (error) {}
    },
    [changeRoomSettings, slug, spaceId?.slug],
  );

  const updateProfileProps: ProfileSettingsProps = React.useMemo(
    () => ({
      name: name || "",
      description: description || "",
      image: { hash: roomImage?.hash || "", url: roomImage?.url || "" },
      discoveryImage: discoveryImage || "",
      updateProfile: handleChangeRoomSettings,
      profileUpdateLoading: editRoomLoading,
      headerTitle: "Room Profile",
      contentTitle: "About Room",
      onDelete: onDeleteRoom,
      onDeleteLoading: deleteRoomLoading,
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
      <TabMenu
        fluid
        className="mt-5 ml-5 mr-5"
        variant="outlined"
        size="normal"
        menus={Menu}
        value={tabValue}
        setTabValue={setTabValue}
      >
        <TabContent id="Profile" value={tabValue} className="mt-12">
          <ProfileSettings {...updateProfileProps} />
        </TabContent>
        <TabContent id="Roles" value={tabValue} className="mt-12">
          <RoleAccessSettings />
        </TabContent>
      </TabMenu>
    </SettingPageWrapper>
  );
};

export default RoomProfile;
