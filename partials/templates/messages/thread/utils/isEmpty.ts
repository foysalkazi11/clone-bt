import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";

function isEmpty(content: MessageContent) {
  if (content.plainContent) return false;
  if (content.files.length > 0) return false;
  if (content.linkUrls.length > 0) return false;
  if (content.mentions.length > 0) return false;
  return true;
}

export default isEmpty;
