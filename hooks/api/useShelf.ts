import { useMutation } from "@apollo/client";
import { UPDATE_SHELF } from "@graphql/archive.graphql";
import { AddOrRemoveBlogsToASpaceArchiveInput } from "@type/graphql";

const useShelf = () => {
  const [updateShelf] = useMutation(UPDATE_SHELF);
  const addToShelf = async (input: AddOrRemoveBlogsToASpaceArchiveInput) => {
    await updateShelf({
      variables: {
        input,
      },
    });
  };
  return addToShelf;
};

export default useShelf;
