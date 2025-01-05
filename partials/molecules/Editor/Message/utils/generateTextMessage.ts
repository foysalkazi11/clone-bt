import { JSONContent } from "@tiptap/react";

function generateTextMessage(text: string): JSONContent {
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
            type: "text",
            text,
          },
        ],
      },
    ],
  };
}

export default generateTextMessage;
