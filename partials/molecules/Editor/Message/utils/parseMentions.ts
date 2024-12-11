import { JSONContent } from "@tiptap/react";
import { ExtendedMention } from "../partials/Mentions";

export function parseMentions(data: JSONContent) {
  const mentions = (data.content || []).flatMap(parseMentions);
  if (data.type === ExtendedMention.Mention && data.attrs?.id?.char === "@") {
    mentions.push(data?.attrs?.id?._id);
  }

  const uniqueMentions = [...new Set(mentions)] as string[];

  return uniqueMentions;
}

export default parseMentions;
