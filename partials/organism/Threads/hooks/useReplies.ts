import { useApolloClient, useLazyQuery } from "@apollo/client";
import { useSpace } from "context/Space.context";
import { GET_SPACE_MESSAGES } from "../../../../graphql/thread.graphql";

const useReplies = () => {
  const { id } = useSpace();
  const { cache } = useApolloClient();
  const [getReplies] = useLazyQuery(GET_SPACE_MESSAGES);

  const handleAllReply = (parentId: string) => {
    getReplies({
      variables: {
        // parentId,
        space: id,
        nextToken: "",
      },
    }).then(({ data }) => {
      cache.modify({
        id: `Message:${parentId}`,
        fields: {
          replies(latestReplies = [], { toReference }) {
            if (!data || !data?.listMessagesForSpace) return latestReplies;

            const prevReplies = data.listMessagesForSpace.items.map((message) =>
              toReference(message),
            );
            return [...prevReplies, ...latestReplies];
          },
        },
      });
    });
  };

  return handleAllReply;
};

export default useReplies;
