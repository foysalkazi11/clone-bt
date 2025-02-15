import { Editor, JSONContent } from "@tiptap/react";

function parseImage(editor: Editor) {
  const html = editor.getHTML();
  const tempElement = document.createElement("div");
  tempElement.innerHTML = html;
  const tag = tempElement.querySelector("img");
  if (!tag) return "";
  return tag.src;
}

export default parseImage;

export function parseImageFromJson(content: any) {
  let firstImageSource: string | null = null;

  function findFirstImage(node: any): void {
    // Return early if we already found an image
    if (firstImageSource) return;

    // Check if current node is a resizableImage
    if (node.type === "resizableImage" && node.attrs?.src) {
      firstImageSource = node.attrs.src;
      return;
    }

    // If node has content, traverse it
    if (node.content && Array.isArray(node.content)) {
      node.content.forEach((child: Node) => {
        if (!firstImageSource) findFirstImage(child);
      });
    }
  }

  findFirstImage(content);
  return firstImageSource;
}
