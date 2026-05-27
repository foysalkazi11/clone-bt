"use client";

import NextTopLoader from "nextjs-toploader";

/**
 * Global top-of-viewport route transition bar (App Router–safe).
 * Replaces next-nprogress-bar AppProgressBar, which can cancel its own start when
 * pushState runs during client navigations.
 */
export default function NavigationProgressBar() {
  return (
    <NextTopLoader
      color="var(--primary, #fe5d1f)"
      height={4}
      showSpinner={false}
      zIndex={99999}
      crawlSpeed={180}
      shadow="0 0 10px var(--primary, #fe5d1f), 0 0 5px var(--primary, #fe5d1f)"
    />
  );
}
