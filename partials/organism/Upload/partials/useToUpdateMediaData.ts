import { useMutation } from "@apollo/client";
import {
  DELETE_MULTIPLE_MEDIA,
  EDIT_A_MEDIA_DATA,
  EDIT_MULTIPLE_MEDIA_DATA,
} from "@graphql/shelf.graphql";
import {
  EditMediaFileInput,
  RemoveMultipleVersionsFromShelfInput,
} from "@type/graphql";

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
export const useToUpdateMultipleMediaData = () => {
  const [updateMultipleMediaData, state] = useMutation(
    EDIT_MULTIPLE_MEDIA_DATA,
  );

  const onMultipleMediaUpdate = async (
    input: Array<EditMediaFileInput> | EditMediaFileInput,
  ) => {
    try {
      await updateMultipleMediaData({ variables: { input } });

      // notification("success", "Successfully updated");
    } catch (error) {
      console.error(error);
      // notification("error", "Failed updated");
    }
  };

  return { onMultipleMediaUpdate, ...state };
};
export const useToRemoveMultipleMediaData = () => {
  const [removeMultipleMediaData, state] = useMutation(DELETE_MULTIPLE_MEDIA);

  const onMultipleMediaRemove = async (
    input: RemoveMultipleVersionsFromShelfInput,
  ) => {
    try {
      await removeMultipleMediaData({ variables: { input } });

      // notification("success", "Successfully Removed");
    } catch (error) {
      console.error(error);
      // notification("error", "Failed Removed");
    }
  };

  return { onMultipleMediaRemove, ...state };
};

export default useToUpdateMediaData;
