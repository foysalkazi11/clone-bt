import { JSONContent } from "@tiptap/react";

export function parseMentions(data: JSONContent) {
  const mentions = (data.content || []).flatMap(parseMentions);
  if (data.type === "mention" && data.attrs?.id?.char === "@") {
    mentions.push(data?.attrs?.id?._id);
  }

  const uniqueMentions = [...new Set(mentions)] as string[];

  return uniqueMentions;
}

export default parseMentions;
