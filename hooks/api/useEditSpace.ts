import { useMutation } from "@apollo/client";
import notification from "@atomic/atoms/Notification.component";
import { EDIT_SPACE } from "@graphql/space.graphql";
import { EditSpace } from "@type/graphql";

const useEditSpace = () => {
  const [changeSettings, state] = useMutation(EDIT_SPACE);
  const handleEditSpace = async (data: EditSpace) => {
    try {
      await changeSettings({ variables: { data } });
      notification("success", "Successfully updated");
    } catch (error) {
      notification("error", "Filed edit space");
    }
  };

  return { handleEditSpace, ...state };
};

export default useEditSpace;
