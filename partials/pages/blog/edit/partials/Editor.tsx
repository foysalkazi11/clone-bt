import { Editor, useEditor } from "@tiptap/react";
import React from "react";
import { Control, useController } from "react-hook-form";

import DocumentEditor from "@atomic/molecules/Editor/Document";

import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";
import { LinkEmbed } from "library/tiptap/LinkEmbed";
import { ImageEditor } from "library/tiptap/ImageEditor";
import { TBlog } from "../types";

const TiptapEditor = ({ control }: { control: Control<TBlog> }) => {
  const {
    field: { onChange, value },
  } = useController<TBlog>({
    name: "body",
    control,
    defaultValue: "",
  });

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TiptapLink.configure({
        openOnClick: false,
      }),
      LinkEmbed,
      ImageEditor,
    ],
    autofocus: true,
    content: value,
    onUpdate: ({ editor }) => {
      const content = editor.getJSON();
      onChange(content);
    },
  });

  return (
    <DocumentEditor
      height={`calc(100vh - (var(--header) + var(--center-panel-header) + ${headerHeight} + ${toolbarHeight})`}
      editor={editor}
    />
  );
};

export default TiptapEditor;

const headerHeight = "33rem";
const toolbarHeight = "5rem";
