import { useMutation } from "@apollo/client";
import { CREATE_NEW_MEDIA_DATA } from "@graphql/archive.graphql";
import { NewMediaDataInput } from "@type/graphql";

const useCreateNewMediaData = () => {
  const [updateShelf] = useMutation(CREATE_NEW_MEDIA_DATA);
  const addToNewMediaData = async (input: NewMediaDataInput) => {
    await updateShelf({
      variables: {
        input,
      },
    });
  };
  return addToNewMediaData;
};

export default useCreateNewMediaData;
