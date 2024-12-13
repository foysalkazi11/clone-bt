import { useMutation } from "@apollo/client";
import { SAVE_MESSAGE } from "@graphql/saved.graphql";
import { useSpace } from "context/Space.context";

const usePinMessage = () => {
  const {
    space: { slug },
  } = useSpace();

  const [saveMessage] = useMutation(SAVE_MESSAGE);
  const onPinMessage = (message: Message) => {
    const { _id, senderInfo, content, isPinned } = message;

    saveMessage({
      variables: {
        messageId: _id!,
      },
      optimisticResponse: {
        togglePinMessage: !isPinned,
      },
      update(cache, { data }) {
        cache.modify({
          id: `Message:${_id}`,
          fields: {
            isPinned: () => data?.togglePinMessage ?? !isPinned,
          },
        });
        cache.modify({
          fields: {
            listPinMessages: (prevMessages, { readField }) => {
              if (!prevMessages) return prevMessages;
              if (data?.togglePinMessage) {
                return {
                  ...prevMessages,
                  items: [
                    {
                      __typename: "PinMessages" as const,
                      _id,
                      content,
                      senderInfo: senderInfo!,
                    },
                    ...prevMessages?.items,
                  ],
                };
              } else {
                return {
                  ...prevMessages,
                  items: prevMessages?.items.filter(
                    (item: any) => readField("_id", item) !== _id,
                  ),
                };
              }
            },
          },
        });
      },
    });
  };

  return onPinMessage;
};

export default usePinMessage;
