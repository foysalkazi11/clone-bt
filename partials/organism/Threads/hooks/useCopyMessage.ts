import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import React from "react";

const useCopyMessage = (editor: React.RefObject<EditorRef>) => {
  const handleCopyText = (content: string) => {
    const text = editor.current?.getText(content)!;
    navigator.clipboard.writeText(text);
  };

  return handleCopyText;
};

export default useCopyMessage;
