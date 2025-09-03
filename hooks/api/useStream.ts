import { useMutation } from "@apollo/client";
import { addMessageToThread } from "@graphql/cache/_thread";
import { CREATE_POST } from "@graphql/thread.graphql";
import { MessageInput } from "@type/graphql";
import React from "react";

const useStream = () => {
  const [postMessage] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      console.log({ useStream: data?.createMessage });
      addMessageToThread(cache, data?.createMessage);
    },
  });
  const addToStream = async (message: MessageInput) => {
    await postMessage({
      variables: {
        input: {
          ...message,
        },
      },
    });
  };
  return { addToStream };
};

export default useStream;
