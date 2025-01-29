import { Editor } from "@tiptap/react";

function parseLink(editor: Editor) {
  const html = editor.getHTML();
  const tempElement = document.createElement("div");
  tempElement.innerHTML = html;
  const tags = tempElement.querySelectorAll("a");
  return Array.from(tags).map((tag) => tag.innerText);
}

export default parseLink;
