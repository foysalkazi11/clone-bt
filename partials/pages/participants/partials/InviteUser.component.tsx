import notification from "library/notification";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import InviteUser, {
  UseData,
} from "@atomic/organism/invite/InviteUser/InviteUser.component";
import {
  InviteInput,
  InviteType,
  NewInviteInput,
  RoleType,
} from "@type/graphql";
import { useRoom } from "context/Room.context";
import useInviteUser from "hooks/api/useInviteUser";
import { useParams } from "next/navigation";
import React, { useEffect, useRef } from "react";

const AddParticipant = () => {
  const params = useParams();
  const editorRef = useRef<EditorRef>(null);

  const { tenant = "", space = "" } = params;
  const { slug: roomId = "" } = useRoom();
  const { handleInviteUser, loading } = useInviteUser();

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current?.setPlaceholder("Optional message");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorRef.current]);

  const submitInvite = async ({ users }: { users: UseData[] }) => {
    let input: NewInviteInput[] = [];
    if (!users.length) return;
    users.forEach((user) => {
      const { email, role, message, _id } = user;
      if (Array.isArray(input)) {
        const arrangedUsers: InviteInput = {
          email,
          role: RoleType.Participant,
          message,
          userId: _id,
          inviteType: roomId ? InviteType.Room : InviteType.Space,
          spaceId: space as string,
          tenantId: tenant as string,
          roomId,
          firstName: user?.firstName || "",
          lastName: user?.lastName || "",
        };

        input.push(arrangedUsers);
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
    <InviteUser
      inviteLabel="space"
      handleInviteSubmit={submitInvite}
      inviteSubmittedLoading={loading}
      inviteFrom="Client"
    />
  );
};

export default AddParticipant;
