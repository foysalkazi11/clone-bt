import { useMutation } from "@apollo/client";
import { EDIT_A_MEET_FOR_STREAM } from "@graphql/meetup.graphql";
import { MeetStatusEnum } from "@type/graphql";
import { useParams } from "next/navigation";

const useUpdateMeetStatus = () => {
  const { meetup } = useParams();
  const [editAMeetForStream] = useMutation(EDIT_A_MEET_FOR_STREAM);

  const handleUpdateMeetStatus = async (status: MeetStatusEnum) => {
    try {
      await editAMeetForStream({
        variables: {
          input: {
            editId: meetup as string,
            createEditMeetStream: { meetStatus: status },
          },
        },
      });
    } catch (error: any) {
      console.log("Failed to update meet status" + error?.message);
    }
  };

  return handleUpdateMeetStatus;
};

export default useUpdateMeetStatus;
