import {
  ApolloCache,
  DefaultContext,
  MutationUpdaterFunction,
  useMutation,
} from "@apollo/client";
import { EDIT_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import {
  EditAMediaDataMutation,
  EditMediaFileInput,
  Exact,
} from "@type/graphql";

const useToUpdateMediaData = () => {
  const [updateAMediaData, state] = useMutation(EDIT_A_MEDIA_DATA);

  const onMediaUpdate = async (
    input: EditMediaFileInput,
    update?:
      | MutationUpdaterFunction<
          EditAMediaDataMutation,
          Exact<{
            input: EditMediaFileInput;
          }>,
          DefaultContext,
          ApolloCache<any>
        >
      | undefined,
  ) => {
    try {
      await updateAMediaData({ variables: { input }, update });

      // notification("success", "Successfully updated");
    } catch (error) {
      console.error(error);
      // notification("error", "Failed updated");
    }
  };

  return { onMediaUpdate, ...state };
};

export default useToUpdateMediaData;
