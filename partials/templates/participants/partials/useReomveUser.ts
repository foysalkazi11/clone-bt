import { useMutation } from "@apollo/client";
import notification from "@atomic/atoms/Notification.component";
import { REMOVE_USERS } from "@graphql/user.graphql";
import { RemoveUsersInput } from "@type/graphql";

const useRemoveUser = () => {
  const [removeUser] = useMutation(REMOVE_USERS);

  const handleRemoveUser = async (
    input: RemoveUsersInput,
    unSelectRows: () => void = () => {},
  ) => {
    try {
      await removeUser({
        variables: {
          input,
        },
        update(cache, { data }) {
          if (!data?.removeUsers) return;
          cache.modify({
            fields: {
              filterUser: (prevMessages, { readField, toReference }) => {
                return {
                  ...prevMessages,
                  users: prevMessages?.users.filter(
                    (user: any) =>
                      !input.userIds.includes(readField("_id", user) || ""),
                  ),
                  total: prevMessages.total - input?.userIds?.length,
                };
              },
            },
          });
        },
      });
      unSelectRows();
      notification("success", "User deleted successfully");
    } catch (error) {
      notification("error", "User deleted failed");
    }
  };

  return handleRemoveUser;
};

export default useRemoveUser;
