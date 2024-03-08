import { Editor } from "@tiptap/react";

function parseLink(editor: Editor) {
  const html = editor.getHTML();
  const tempElement = document.createElement("div");
  tempElement.innerHTML = html;
  const tag = tempElement.querySelector("a");
  if (!tag) return "";
  return tag.innerText;
}

export default parseLink;
