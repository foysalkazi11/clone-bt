import { useMemo } from "react";

/**
 * Parse TipTap JSON content and extract all galleryLink node IDs.
 * Used by Post.component to render GalleryRichLinkCard in the feed.
 */
export function useGalleryLinksFromContent(
  content: string | null | undefined,
): string[] {
  return useMemo(() => {
    if (!content) return [];
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const doc = JSON.parse(content) as { type: string; content?: any[] };
      const ids: string[] = [];

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      function walk(node: any): void {
        if (node.type === "galleryLink" && node.attrs?.galleryId) {
          ids.push(node.attrs.galleryId as string);
        }
        node.content?.forEach(walk);
      }

      walk(doc);
      return ids;
    } catch {
      return [];
    }
  }, [content]);
}
