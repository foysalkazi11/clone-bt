"use client";
import React from "react";
import { useSpace } from "context/Space.context";
import { useMutation } from "@apollo/client";
import { DELETE_SPACE, EDIT_SPACE } from "@graphql/space.graphql";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { faCircleUser } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const SpaceProfile = ({ params }: PageProps) => {
  const { space } = useSpace();
  // const [show, setShow] = React.useState(false);
  const router = useRouter();
  const navigate = useNavigation();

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

  const updateProfileProps: ProfileSettingsProps = React.useMemo(
    () => ({
      name: space.name || "",
      description: space.description || "",
      image: {
        hash: space.image?.hash ?? "",
        url: space.image?.url ?? "",
      },
      discoveryImage: space.banner || "",
      updateProfile: async (value) => {
        await changeSettings({
          variables: {
            data: {
              editId: params.space,
              editableObject: {
                name: value.name,
                description: value.description,
                spaceImage: {
                  imageHash: value.image?.hash ?? "",
                  url: value.image?.url ?? "",
                },
                discoveryImage: value.discoveryImage,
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
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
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

export default SpaceProfile;
