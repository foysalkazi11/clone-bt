"use client";
import React from "react";
import { useSpace } from "context/Space.context";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import ProfileSettings, {
  ProfileSettingsProps,
} from "@atomic/templates/profileSettings/ProfileSettings.component";
import { faCircleUser } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import InvitePanel from "../../participants/members/partials/invite/InvitePanel";
import { InviteType, SpaceRoleType } from "@type/graphql";
import Invite from "@atomic/organism/invite/Invite.component";
import { SPACE_USER_TYPE } from "data/users";

const SpaceProfile = ({ params }: PageProps) => {
  const { space } = useSpace();
  const [show, setShow] = React.useState(false);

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
      <InvitePanel
        showState={[show, setShow]}
        inviteType={InviteType.Space}
        roles={SPACE_USER_TYPE}
      />
      <ProfileSettings {...updateProfileProps} />
    </SettingPageWrapper>
  );
};

export default SpaceProfile;
