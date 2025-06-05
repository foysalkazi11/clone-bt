import { ApolloCache, BaseMutationOptions, useMutation } from "@apollo/client";
import { UPDATE_USER } from "@graphql/user.graphql";
import { EditUser, UpdateUserMutation } from "@type/graphql";

const useUpdateUserProfile = () => {
  const [updateUser, updateState] = useMutation(UPDATE_USER);

  const handleUpdateUserProfile = async (
    input: EditUser,
    update: (cache: ApolloCache<any>) => void = () => {},
    onCompleted?:
      | ((
          data: UpdateUserMutation,
          clientOptions?: BaseMutationOptions,
        ) => void)
      | undefined,
  ) => {
    try {
      await updateUser({
        variables: { input },
        onCompleted,
        update,
      });
    } catch (error) {
      throw error;
    }
  };
  return { handleUpdateUserProfile, ...updateState };
};

export default useUpdateUserProfile;
