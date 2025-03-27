"use client";
import { useLazyQuery } from "@apollo/client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { GET_CHAT_ID_FOR_ADMIN_MESSAGE } from "@graphql/meetup.graphql";
import { AdminMessageFilter } from "@type/graphql";
import Conversation from "app/[tenant]/[space]/[room]/settings/participants/access/partials/Conversation";
import { useCreateAndViewMeetupContext } from "context/CreateAndViewMeetupList.context";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
type AdminStreamProps = {
  //   meetupId: string;
  //   userId: string;
  //   changePanel: (panel: MeetupPanel, editMeetupId?: string) => void;
  // filter?: AdminMessageFilter;
};
const AdminStream = () => {
  const [invites, setInvites] = useState<string[]>([]);
  const [showMessages, setShowMessages] = useState(false);
  const [getChatIdForAdmin] = useLazyQuery(GET_CHAT_ID_FOR_ADMIN_MESSAGE, {
    fetchPolicy: "cache-and-network",
  });
  const router = useRouter();
  const navigate = useNavigation();
  const [filter, setFilter] = useState<AdminMessageFilter>({});
  const {
    changePanel,
    updateEditMeetupId,
    editMeetupId: meetupId,
    userIdForAdminMessage: userId,
  } = useCreateAndViewMeetupContext();
  //   const params = useParams();
  //   console.log({ params });

  const openAdminMessagePanel = useCallback(
    async (meetId: string, userId: string) => {
      try {
        if (meetId && userId) {
          const { data } = await getChatIdForAdmin({
            variables: { input: { meetId, userId } },
          });
          setInvites([data?.getChatIdForAdminMessage?.inviteId || ""]);
        } else {
          setInvites([]);
        }
      } catch (error) {}
    },
    [getChatIdForAdmin],
  );

  const toggleAdminMessagePanel = () => {
    changePanel("scheduleMeetup", "");
    // router.back();
  };

  useEffect(() => {
    if (meetupId) {
      openAdminMessagePanel(meetupId as string, (userId as string) || "");
    }
  }, [openAdminMessagePanel, meetupId, userId]);
  return (
    <div>
      <Actionbar onCustomBack={toggleAdminMessagePanel} title="Admin Stream">
        {/* <IconButton
            variant="outline"
            icon={faTimes}
            onClick={toggleAdminMessagePanel}
          /> */}
      </Actionbar>
      <Conversation invites={invites} filter={filter} />
    </div>
  );
};

export default AdminStream;
