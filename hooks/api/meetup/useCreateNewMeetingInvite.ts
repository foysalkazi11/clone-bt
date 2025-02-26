import { useMutation } from "@apollo/client";
import { CREATE_MEET_INVITE } from "@graphql/meetup.graphql";
import { CreateMeetInviteInput } from "@type/graphql";

const useCreateNewMeetingInvite = () => {
  const [createMeetupInvite] = useMutation(CREATE_MEET_INVITE);
  const handleCreateNewMeetingInvite = async (input: CreateMeetInviteInput) => {
    try {
      return await createMeetupInvite({
        variables: { input },
        errorPolicy: "none", // Explicit error policy
      });
    } catch (error) {
      throw error; // Re-throw the error to be caught by the caller
    }
  };
  return handleCreateNewMeetingInvite;
};

export default useCreateNewMeetingInvite;
