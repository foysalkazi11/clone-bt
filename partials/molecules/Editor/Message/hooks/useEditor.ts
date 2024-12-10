import { ForwardedRef, useEffect, useImperativeHandle, useState } from "react";
import { Editor } from "@tiptap/react";
import { ContentFragment } from "@type/graphql";

export interface EditorRef {
  focus: () => void;
  edit: (message: Message) => void;
  reset: () => void;
  getText: (message: string) => string;
  setPlaceholder: (message: string) => void;
  setContent: (message: string) => void;
}

interface EditorProps {
  ref: ForwardedRef<EditorRef | null>;
  placeholder?: string;
  editor: Editor | null;
  setContents: Dispatch<ContentFragment[]>;
}
const useEditorHandler = (props: EditorProps) => {
  const { ref, editor, placeholder, setContents } = props;
  const [editId, setEditId] = useState("");

  useEffect(() => {
    const placeholderExtension = editor?.extensionManager?.extensions?.find(
      (ext) => ext.name === "placeholder",
    );
    if (placeholderExtension) {
      placeholderExtension.options.placeholder = placeholder;
    }
  }, [editor?.extensionManager?.extensions, placeholder]);

  useImperativeHandle(ref, () => ({
    focus() {
      editor?.commands.focus();
    },
    edit(message: Message) {
      if (!message || !message.content) return;

      editor?.commands.focus();
      editor?.commands.setContent(JSON.parse(message.content));

      // const images: ImageState[] =
      //   message.images?.map((message, index) => ({
      //     id: message.fileName! + index,
      //     name: message.fileName!,
      //     url: message.url!,
      //     hash: message.hash!,
      //     loading: false,
      //     objectUrl: "",
      //   })) || [];
      // setImages(images);

      // const files: FileState[] =
      //   message?.files?.map((file, index) => ({
      //     id: file.name! + index,
      //     name: file.name!,
      //     url: file.url,
      //     loading: false,
      //     uploadUrl: "",
      //     type: file.type,
      //     size: 0,
      //     thumbnail: "",
      //   })) ?? [];
      // setFiles(files);

      setEditId(message._id!);
    },
    reset() {
      setEditId("");
      editor?.commands.clearContent();
      setContents([]);
    },
    getText(message: string) {
      /** Temporary storing text in the editor */
      editor?.commands.setContent(JSON.parse(message));
      /** Getting the stored text from the editor */
      const text = editor?.getText() ?? "";
      /** Clearing the editor content again */
      editor?.commands.clearContent();
      return text;
    },
    setPlaceholder(placeholder: string) {
      const placeholderExtension = editor?.extensionManager?.extensions?.find(
        (ext) => ext.name === "placeholder",
      );
      if (placeholderExtension) {
        placeholderExtension.options.placeholder = placeholder;
      }
    },
    setContent(content: string) {
      const parseContent = JSON.parse(content || "");
      console.log("parseContent", parseContent);

      editor?.commands.focus();
      editor?.commands.setContent(parseContent);
    },
  }));
  return editId;
};

export default useEditorHandler;
