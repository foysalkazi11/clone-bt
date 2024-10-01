import TextAlign from "@tiptap/extension-text-align";
import { generateHTML } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import React, { useMemo } from "react";
import Mention from "@tiptap/extension-mention";

const useEditorContent = (content: string | null | undefined) => {
  const output = useMemo(() => {
    if (!content) return "";
    try {
      const result = JSON.parse(content);
      return generateHTML(result, [
        StarterKit,
        TextAlign,
        Link,
        Image,
        Mention.configure({
          HTMLAttributes: {
            class: "mention",
          },
        }),
      ]);
    } catch (e) {
      return content;
    }
  }, [content]);

  return output;
};

export default useEditorContent;
