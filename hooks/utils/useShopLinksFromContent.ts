import { useMemo } from "react";
import type { ShopLinkType } from "partials/molecules/Editor/extensions/ShopLinkNode";

export interface ShopLinkEntry {
  linkType: ShopLinkType;
  entityId: string;
}

/**
 * Parse TipTap JSON content and extract all shopLink nodes.
 * Used by Post.component to render ShopRichLinkCard components in the feed.
 */
export function useShopLinksFromContent(
  content: string | null | undefined,
): ShopLinkEntry[] {
  return useMemo(() => {
    if (!content) return [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const doc = JSON.parse(content) as { type: string; content?: any[] };
      const links: ShopLinkEntry[] = [];

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      function walk(node: any): void {
        if (
          node.type === "shopLink" &&
          node.attrs?.linkType &&
          node.attrs?.entityId
        ) {
          links.push({
            linkType: node.attrs.linkType as ShopLinkType,
            entityId: node.attrs.entityId as string,
          });
        }
        node.content?.forEach(walk);
      }

      walk(doc);
      return links;
    } catch {
      return [];
    }
  }, [content]);
}
