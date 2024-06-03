import { useMutation } from "@apollo/client";
import { DELETE_POST } from "@graphql/thread.graphql";
import { useSpace } from "context/Space.context";

const useDeleteMessage = () => {
  const { id: spaceId } = useSpace();
  const [deleteMessage] = useMutation(DELETE_POST, {
    update(cache, { data }) {
      cache.evict({ id: `Message:${data?.deleteAMessage}` });
    },
  });
  const handleDelete = (id: string) => {
    deleteMessage({
      variables: {
        input: {
          _id: id,
          space: spaceId,
          room: "",
        },
      },
      optimisticResponse: {
        deleteAMessage: id,
      },
    });
  };
  return handleDelete;
};

export default useDeleteMessage;
