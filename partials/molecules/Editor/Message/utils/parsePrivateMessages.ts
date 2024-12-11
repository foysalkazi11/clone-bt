import { JSONContent } from "@tiptap/react";
import { ExtendedMention } from "../partials/Mentions";

function parsePrivateMessages(data: JSONContent) {
  const privateMessages = (data.content || []).flatMap(parsePrivateMessages);
  if (
    data.type === ExtendedMention.PrivateMention &&
    data.attrs?.id?.char === "!"
  ) {
    privateMessages.push(data?.attrs?.id?._id);
  }

  const uniquePrivateMessages = [...new Set(privateMessages)] as string[];

  return uniquePrivateMessages;
}

export default parsePrivateMessages;
