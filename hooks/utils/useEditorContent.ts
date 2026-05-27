import TextAlign from "@tiptap/extension-text-align";
import { generateHTML, mergeAttributes } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { useMemo } from "react";
import Mention from "@tiptap/extension-mention";

import { ExtendedMention } from "@atomic/molecules/Editor/Message/partials/Mentions";
import { ShopLinkNode } from "@atomic/molecules/Editor/extensions/ShopLinkNode";
import { GalleryLinkNode } from "@atomic/molecules/Editor/extensions/GalleryLinkNode";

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
        ShopLinkNode,
        GalleryLinkNode,
        Mention.extend({ name: ExtendedMention.Mention }).configure({
          renderHTML({ node }) {
            return [
              "span",
              mergeAttributes({ class: "mention" }),
              [
                "i",
                { class: "mention__char" },
                `${node.attrs?.id?.char || "@"}`,
              ],
              `${node.attrs?.label}`,
            ];
          },
        }),
        Mention.extend({ name: ExtendedMention.PrivateMention }).configure({
          renderHTML({ node }) {
            return [
              "span",
              mergeAttributes({ class: "mention" }),
              [
                "i",
                { class: "mention__char" },
                `${node.attrs?.id?.char || "!"}`,
              ],
              `${node.attrs?.label}`,
            ];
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
