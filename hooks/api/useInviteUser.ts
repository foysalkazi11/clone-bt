import { useMutation } from "@apollo/client";
import { INVITE_USER } from "@graphql/user.graphql";
import { InviteInput } from "@type/graphql";
import { useCallback } from "react";

const useInviteUser = () => {
  const [inviteUser, state] = useMutation(INVITE_USER);
  const handleInviteUser = useCallback(
    async (input: InviteInput) => {
      await inviteUser({
        variables: {
          // @ts-ignore
          input,
        },
      });
    },
    [inviteUser],
  );

  return { handleInviteUser, ...state };
};

export default useInviteUser;
