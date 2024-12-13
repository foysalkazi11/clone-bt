import { Editor } from "@tiptap/react";

function parseImage(editor: Editor) {
  const html = editor.getHTML();
  const tempElement = document.createElement("div");
  tempElement.innerHTML = html;
  const tag = tempElement.querySelector("img");
  if (!tag) return "";
  return tag.src;
}

export default parseImage;
