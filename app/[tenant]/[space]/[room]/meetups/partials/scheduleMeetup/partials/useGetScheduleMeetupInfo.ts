// path: hooks/useScheduleMeetingInviteList.ts
import { useQuery } from "@apollo/client";
import { GET_A_SCHEDULE_MEETUP_INVITE_LIST } from "@graphql/meetup.graphql";
// Adjust the import path accordingly

const useGetScheduleMeetupInfo = (editMeetupId: string | undefined) => {
  const { data, loading, error } = useQuery(GET_A_SCHEDULE_MEETUP_INVITE_LIST, {
    variables: { meetId: editMeetupId || "" },
    skip: !editMeetupId,
    fetchPolicy: "cache-and-network",
  });

  return { data, loading, error };
};

export default useGetScheduleMeetupInfo;
