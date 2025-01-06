import { ApolloCache, useMutation } from "@apollo/client";
import { UPDATE_USER } from "@graphql/user.graphql";
import { EditUser } from "@type/graphql";

const useUpdateUserProfile = () => {
  const [updateUser, updateState] = useMutation(UPDATE_USER);

  const handleUpdateUserProfile = async (
    input: EditUser,
    update: (cache: ApolloCache<any>) => void = () => {},
  ) => {
    try {
      await updateUser({
        variables: { input },
        update,
      });
    } catch (error) {}
  };
  return { handleUpdateUserProfile, ...updateState };
};

export default useUpdateUserProfile;
