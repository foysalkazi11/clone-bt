"use client";
import React from "react";
import { useSpace } from "context/Space.context";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";

const SpaceProfile = ({ params }: PageProps) => {
  const { space } = useSpace();
  const [changeSettings, { loading: editSpaceLoading }] =
    useMutation(EDIT_SPACE);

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
                  imageHash: space.image?.hash ?? "",
                  url: space.image?.url ?? "",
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
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return <ProfileSettings {...updateProfileProps} />;
};

export default SpaceProfile;
