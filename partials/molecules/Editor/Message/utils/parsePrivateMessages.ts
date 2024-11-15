import { JSONContent } from "@tiptap/react";

function parsePrivateMessages(data: JSONContent) {
  const privateMessages = (data.content || []).flatMap(parsePrivateMessages);
  if (data.type === "mention" && data.attrs?.id?.char === "!") {
    privateMessages.push(data?.attrs?.id?._id);
  }

  const uniquePrivateMessages = [...new Set(privateMessages)] as string[];

  return uniquePrivateMessages;
}

export default parsePrivateMessages;
