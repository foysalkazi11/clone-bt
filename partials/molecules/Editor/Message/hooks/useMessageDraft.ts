/* eslint-disable react-hooks/exhaustive-deps */
import { Editor, JSONContent } from "@tiptap/react";
import { useTenant } from "context/Tenant.context";
import { useEffect, useState, useCallback } from "react";
import { debounce } from "utils/debounce";

const useMessageDraft = (
  draftKey: string | undefined,
  editor: Editor | null,
) => {
  const { slug } = useTenant();
  useEffect(() => {
    if (!editor || !draftKey) return;

    const storedText = localStorage.getItem("tiptap:" + draftKey);
    console.log({ storedText, slug, draftKey });
    if (storedText && editor) {
      editor?.commands.setContent(JSON.parse(storedText));
    }
  }, [draftKey]);

  const debouncedSaveToLocalStorage = useCallback(
    debounce((editor: Editor) => {
      if (editor.isEmpty) {
        localStorage.removeItem("tiptap:" + draftKey);
      } else {
        localStorage.setItem(
          "tiptap:" + draftKey,
          JSON.stringify(editor.getJSON()),
        );
      }
    }, 2000),
    [draftKey],
  );

  return debouncedSaveToLocalStorage;
};

export default useMessageDraft;
