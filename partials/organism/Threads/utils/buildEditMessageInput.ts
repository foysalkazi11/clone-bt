import { MessageContent } from "@atomic/molecules/Editor/Message/Message.component";

export function buildEditMessageInput(
  editId: string,
  content: MessageContent,
  processedFiles: any[],
) {
  return {
    _id: editId,
    content: content.content,
    plainContent: content.plainContent,
    files: processedFiles,
    linkUrls: content.linkUrls ?? [],
    mentions: content.mentions ?? [],
  };
}
