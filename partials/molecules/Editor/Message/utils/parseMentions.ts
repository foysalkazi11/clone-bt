import { JSONContent } from "@tiptap/react";

function parseMentions(data: JSONContent) {
  const mentions = (data.content || []).flatMap(parseMentions);
  if (data.type === "mention") {
    mentions.push(data?.attrs?.id);
  }

  const uniqueMentions = [...new Set(mentions)] as string[];

  return uniqueMentions;
}

export default parseMentions;
