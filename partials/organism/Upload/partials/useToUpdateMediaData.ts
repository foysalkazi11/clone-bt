import { useMutation } from "@apollo/client";
import { EDIT_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import { EditMediaFileInput } from "@type/graphql";

const useToUpdateMediaData = () => {
  const [updateAMediaData, state] = useMutation(EDIT_A_MEDIA_DATA);

  const onMediaUpdate = async (input: EditMediaFileInput) => {
    try {
      await updateAMediaData({ variables: { input } });

      // notification("success", "Successfully updated");
    } catch (error) {
      console.error(error);
      // notification("error", "Failed updated");
    }
  };

  return { onMediaUpdate, ...state };
};

export default useToUpdateMediaData;
