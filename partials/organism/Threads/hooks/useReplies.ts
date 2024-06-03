import { useApolloClient, useLazyQuery } from "@apollo/client";
import { GET_REPLIES } from "@graphql/thread.graphql";
import { useSpace } from "context/Space.context";

const useReplies = () => {
  const { id } = useSpace();
  const { cache } = useApolloClient();
  const [getReplies] = useLazyQuery(GET_REPLIES);

  const handleAllReply = (parentId: string) => {
    getReplies({
      variables: {
        input: {
          parentId,
          space: id,
          limit: 100,
          nextToken: "",
        },
      },
    }).then(({ data }) => {
      cache.modify({
        id: `Message:${parentId}`,
        fields: {
          replies(latestReplies = [], { toReference }) {
            if (!data || !data?.listReplyMessages) return latestReplies;

            const prevReplies = data.listReplyMessages.map((message) =>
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
