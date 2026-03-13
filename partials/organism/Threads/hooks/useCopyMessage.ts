import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import React from "react";

const useCopyMessage = (editor: React.RefObject<EditorRef | null>) => {
  const handleCopyText = (content: string) => {
    const text = editor.current?.getText(content)!;
    navigator.clipboard.writeText(text);
  };

  return handleCopyText;
};

export default useCopyMessage;
