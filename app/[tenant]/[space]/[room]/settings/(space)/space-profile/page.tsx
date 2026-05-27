"use client";
import React, { useState } from "react";
import { useSpace } from "context/Space.context";
import { useMutation } from "@apollo/client";
import { DELETE_SPACE, EDIT_SPACE } from "@graphql/space.graphql";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { faCircleUser } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { useParams, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import RoleAccessSettings from "../../(hub)/tenant/partials/integrations/RoleAccessSettings.component";

const Menu = ["Profile", "Roles"] as const;

const SpaceProfile = () => {
  const { space: spaceSlug } = useParams() as { space: string };
  const { space } = useSpace();
  // const [show, setShow] = React.useState(false);
  const router = useRouter();
  const navigate = useNavigation();
  const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("Profile");
  const [changeSettings, { loading: editSpaceLoading }] =
    useMutation(EDIT_SPACE);
  const [removeASpace, { loading: spaceDeleteLoading }] =
    useMutation(DELETE_SPACE);
  const handleRemoveASpace = async () => {
    try {
      await removeASpace({ variables: { spaceId: space.slug } });
      router.push(
        navigate.toSpace({
          space: "home",
          page: routes.library.stream,
        }),
      );
    } catch (error) {}
  };

  const updateProfileProps: ProfileSettingsProps = {
    name: space.name || "",
    description: space.description || "",
    image: {
      hash: space.image?.hash ?? "",
      url: space.image?.url ?? "",
    },
    discoveryImage: space.banner || "",
    bannerOverlayEnabled: space.bannerOverlayEnabled ?? true,
    bannerOverlayOpacity: space.bannerOverlayOpacity ?? 40,
    bannerOverlayDirection: space.bannerOverlayDirection ?? "bottom",
    bannerTitleVisible: space.bannerTitleVisible ?? true,
    updateProfile: async (value) => {
      await changeSettings({
        variables: {
          data: {
            editId: spaceSlug,
            editableObject: {
              name: value.name,
              description: value.description,
              spaceImage: {
                imageHash: value.image?.hash ?? "",
                url: value.image?.url ?? "",
              },
              discoveryImage: value.discoveryImage,
              bannerOverlayEnabled: value.bannerOverlayEnabled,
              bannerOverlayOpacity: value.bannerOverlayOpacity,
              bannerOverlayDirection: value.bannerOverlayDirection,
              bannerTitleVisible: value.bannerTitleVisible,
            },
          },
        },
      });
    },
    profileUpdateLoading: editSpaceLoading,
    headerTitle: "Space Profile",
    contentTitle: "About Space",
    onDeleteLoading: spaceDeleteLoading,
    onDelete: handleRemoveASpace,
  };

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

export default SpaceProfile;
