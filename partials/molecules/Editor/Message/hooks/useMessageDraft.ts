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
  const [draft, setDraft] = useState<string>("");
  useEffect(() => {
    if (!editor || !draftKey) return;
    // editor.on("update", ({ editor }) => {
    //   debouncedSaveToLocalStorage(editor.getJSON());
    // });

    const storedText = localStorage.getItem("tiptap:" + slug + draftKey);
    console.log(storedText);
    if (storedText && editor) {
      setDraft(storedText);
      editor?.commands.setContent(JSON.parse(storedText));
    }
  }, [draftKey]);

  const debouncedSaveToLocalStorage = useCallback(
    debounce((json: JSONContent) => {
      localStorage.setItem("tiptap:" + slug + draftKey, JSON.stringify(json));
    }, 2000),
    [],
  );

  return debouncedSaveToLocalStorage;
};

export default useMessageDraft;
