import { MutationFunctionOptions, useMutation } from "@apollo/client";
import { WITHDRAW_INVITE } from "@graphql/invited.graphql";
import {
  Exact,
  WithdrawInviteInput,
  WithdrawInviteMutation,
} from "@type/graphql";
import { useCallback } from "react";

const useWithdrawInvite = () => {
  const [WithdrawInvite, state] = useMutation(WITHDRAW_INVITE);
  const handleWithdrawInvite = useCallback(
    async (
      options?: MutationFunctionOptions<
        WithdrawInviteMutation,
        Exact<{
          input: WithdrawInviteInput;
        }>
      >,
    ) => {
      await WithdrawInvite(options);
    },
    [WithdrawInvite],
  );

  return { handleWithdrawInvite, ...state };
};

export default useWithdrawInvite;
