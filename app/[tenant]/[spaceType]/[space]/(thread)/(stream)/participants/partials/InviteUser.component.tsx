import notification from "@atomic/atoms/Notification.component";
import Invite, { UseData } from "@atomic/organism/invite/Invite.component";
import {
  InviteInputData,
  InviteInput,
  InputMaybe,
  RoleType,
  InviteType,
} from "@type/graphql";
import { useRoom } from "context/Room.context";
import { SPACE_USER_TYPE } from "data/users";
import useInviteUser from "hooks/api/useInviteUser";
import { useParams } from "next/navigation";
import React from "react";

const InviteUser = () => {
  const params = useParams();
  const { tenant = "", spaceType = "", space = "" } = params;

  const { slug: roomId = "", isRoom } = useRoom();
  const { handleInviteUser, loading } = useInviteUser();

  const funcInviteUser = async ({ users }: { users: UseData[] }) => {
    let input: InviteInputData = {
      notRegisteredEmails: [],
      invites: [],
    } as InviteInputData;
    if (!users.length) return;
    users.forEach((user) => {
      const { email = "", role = "", message = "", _id = "" } = user;
      if (_id) {
        if (Array.isArray(input.invites)) {
          const arrangedUsers: InviteInput = {
            email,
            role: role as InputMaybe<RoleType>,
            message,
            userId: _id,
            inviteType: roomId ? InviteType.Room : InviteType.Space,
            spaceId: space as string,
            tenantId: tenant as string,
            roomId: roomId,
          };

          input.invites.push(arrangedUsers);
        }
      } else {
        // if (Array.isArray(input.notRegisteredEmails)) {
        //   input.notRegisteredEmails.push(email);
        // }
      }
    });

    try {
      await handleInviteUser(input);
      notification("success", "Invite sent successfully");
    } catch (error) {
      notification("error", "Failed to sent invitation");
    }
  };
  return (
    <Invite
      handleInviteSubmit={funcInviteUser}
      role={roomId ? [] : SPACE_USER_TYPE}
      roomId={roomId || ""}
      inviteSubmittedLoading={loading}
    />
  );
};

export default InviteUser;
