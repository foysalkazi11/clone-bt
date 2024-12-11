import { ApolloCache, useMutation } from "@apollo/client";
import { EDIT_A_MEET_FOR_STREAM } from "@graphql/meetup.graphql";
import {
  CreateEditMeetStreamInput,
  EditMeetStreamInput,
  MeetStatusEnum,
} from "@type/graphql";
import { useParams } from "next/navigation";

const useUpdateMeetStream = () => {
  const [editAMeetForStream] = useMutation(EDIT_A_MEET_FOR_STREAM);

  const handleUpdateMeetStream = async (
    input: EditMeetStreamInput,
    onUpdateCache?: (cache: ApolloCache<object>, message: Message) => void,
  ) => {
    try {
      await editAMeetForStream({
        variables: {
          input,
        },
        update(cache, { data }) {
          if (!data || !data?.editAMeetForStream) return;
          //addMessageToThread(cache, data?.createMessage);
          onUpdateCache && onUpdateCache(cache, data?.editAMeetForStream);
        },
      });
    } catch (error: any) {
      console.log("Failed to update meet status" + error?.message);
    }
  };

  return handleUpdateMeetStream;
};

export default useUpdateMeetStream;
