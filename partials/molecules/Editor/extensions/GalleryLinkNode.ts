import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { Plugin, PluginKey, TextSelection } from "prosemirror-state";
import { GalleryLinkNodeView } from "../partials/GalleryLinkNodeView";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    galleryLink: {
      insertGalleryLink: (galleryId: string) => ReturnType;
    };
  }
}

/**
 * GalleryLinkNode — atomic block node for gallery rich links.
 *
 * Stored in TipTap JSON as:
 *   { type: "galleryLink", attrs: { galleryId: "<24-hex>" } }
 *
 * In the editor: renders via ReactNodeViewRenderer (GalleryLinkNodeView).
 * In the feed:   Post/message rendering extracts galleryLink nodes and
 *                renders <StreamGalleryCard> components alongside the text.
 *
 * Paste handler: detects BigTopa gallery URLs (/[tenant]/gallery/[id])
 *                and auto-upgrades to the node.
 */
export const GalleryLinkNode = Node.create({
  name: "galleryLink",

  // Block-level, sits between paragraphs
  group: "block",

  // Atomic — cannot be partially selected or split
  atom: true,

  addAttributes() {
    return {
      galleryId: { default: null },
    };
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-gallery-link": "true",
        class: "gallery-link-placeholder",
      }),
    ];
  },

  parseHTML() {
    return [{ tag: "div[data-gallery-link]" }];
  },

  addCommands() {
    return {
      insertGalleryLink:
        (galleryId: string) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: { galleryId },
          });
        },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(GalleryLinkNodeView);
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("galleryLinkPaste"),
        props: {
          handlePaste(view, event) {
            const text = event.clipboardData?.getData("text/plain") ?? "";

            // /[anything]/gallery/<24-hex>
            const galleryMatch = text.match(/\/gallery\/([a-f0-9]{24})/i);
            if (!galleryMatch) return false;

            event.preventDefault();
            const { state, dispatch } = view;
            const node = state.schema.nodes.galleryLink?.create({
              galleryId: galleryMatch[1],
            });
            if (!node) return false;

            const tr = state.tr.replaceSelectionWith(node);
            const insertPos = tr.selection.to;
            const paragraph = state.schema.nodes.paragraph?.create();
            if (paragraph) {
              tr.insert(insertPos, paragraph);
              tr.setSelection(TextSelection.create(tr.doc, insertPos + 1));
            }
            dispatch(tr);
            return true;
          },
        },
      }),
    ];
  },
});
