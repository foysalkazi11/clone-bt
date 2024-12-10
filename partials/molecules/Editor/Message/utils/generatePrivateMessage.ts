import { JSONContent } from "@tiptap/react";

const generatePrivateMessage = (
  userId: string,
  userName: string,
): JSONContent => {
  return {
    type: "doc",
    content: [
      {
        type: "paragraph",
        attrs: {
          textAlign: "left",
        },
        content: [
          {
            type: "PRIVATE_MENTION",
            attrs: {
              id: {
                _id: userId,
                char: "!",
              },
              label: userName,
            },
          },
          {
            type: "text",
            text: " ",
          },
        ],
      },
    ],
  };
};

export default generatePrivateMessage;
