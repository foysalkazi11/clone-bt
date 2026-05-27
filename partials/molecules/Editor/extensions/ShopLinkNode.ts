import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import { Plugin, PluginKey, TextSelection } from "prosemirror-state";
import { ShopLinkNodeView } from "../partials/ShopLinkNodeView";

export type ShopLinkType = "product" | "campaign";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    shopLink: {
      insertShopLink: (linkType: ShopLinkType, entityId: string) => ReturnType;
    };
  }
}

/**
 * ShopLinkNode — atomic block node for product and campaign rich links.
 *
 * Stored in TipTap JSON as:
 *   { type: "shopLink", attrs: { linkType: "product"|"campaign", entityId: "<24-hex>" } }
 *
 * In the editor: renders via ReactNodeViewRenderer (ShopLinkNodeView).
 * In the feed:   Post.component parses the JSON, extracts shopLink nodes,
 *                and renders <ShopRichLinkCard> components alongside the text.
 *
 * Paste handler: detects BigTopa shop URLs and auto-upgrades to the node.
 */
export const ShopLinkNode = Node.create({
  name: "shopLink",

  // Block-level, sits between paragraphs
  group: "block",

  // Atomic — cannot be partially selected or split
  atom: true,

  addAttributes() {
    return {
      linkType: { default: null },
      entityId: { default: null },
    };
  },

  renderHTML({ HTMLAttributes }) {
    // Placeholder used by generateHTML (feed path) — React component renders separately
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-shop-link": "true",
        class: "shop-link-placeholder",
      }),
    ];
  },

  parseHTML() {
    return [{ tag: "div[data-shop-link]" }];
  },

  addCommands() {
    return {
      insertShopLink:
        (linkType: ShopLinkType, entityId: string) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: { linkType, entityId },
          });
        },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(ShopLinkNodeView);
  },

  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("shopLinkPaste"),
        props: {
          handlePaste(view, event) {
            const text = event.clipboardData?.getData("text/plain") ?? "";

            // /[anything]/shop/product/<24-hex>
            const productMatch = text.match(/\/shop\/product\/([a-f0-9]{24})/i);
            if (productMatch) {
              event.preventDefault();
              const { state, dispatch } = view;
              const node = state.schema.nodes.shopLink?.create({
                linkType: "product",
                entityId: productMatch[1],
              });
              if (!node) return false;
              // Insert node then a new paragraph after it, place cursor in the paragraph
              const tr = state.tr.replaceSelectionWith(node);
              const insertPos = tr.selection.to;
              const paragraph = state.schema.nodes.paragraph?.create();
              if (paragraph) {
                tr.insert(insertPos, paragraph);
                tr.setSelection(TextSelection.create(tr.doc, insertPos + 1));
              }
              dispatch(tr);
              return true;
            }

            // /[anything]/shop/campaign/<24-hex>
            const campaignMatch = text.match(
              /\/shop\/campaign\/([a-f0-9]{24})/i,
            );
            if (campaignMatch) {
              event.preventDefault();
              const { state, dispatch } = view;
              const node = state.schema.nodes.shopLink?.create({
                linkType: "campaign",
                entityId: campaignMatch[1],
              });
              if (!node) return false;
              // Insert node then a new paragraph after it, place cursor in the paragraph
              const tr = state.tr.replaceSelectionWith(node);
              const insertPos = tr.selection.to;
              const paragraph = state.schema.nodes.paragraph?.create();
              if (paragraph) {
                tr.insert(insertPos, paragraph);
                tr.setSelection(TextSelection.create(tr.doc, insertPos + 1));
              }
              dispatch(tr);
              return true;
            }

            return false;
          },
        },
      }),
    ];
  },
});
