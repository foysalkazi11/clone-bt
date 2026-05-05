"use client";

import { useRouter as useNextRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import { useMemo } from "react";

/**
 * Same as `useRouter` from `next/navigation`, but starts the global top loader for
 * programmatic navigations (buttons, effects). Link clicks are already handled by
 * `NavigationProgressBar` / NextTopLoader.
 */
export function useProgressRouter() {
  const router = useNextRouter();
  const { start } = useTopLoader();

  return useMemo(
    () => ({
      ...router,
      push: (
        ...args: Parameters<typeof router.push>
      ): ReturnType<typeof router.push> => {
        start();
        return router.push(...args);
      },
      replace: (
        ...args: Parameters<typeof router.replace>
      ): ReturnType<typeof router.replace> => {
        start();
        return router.replace(...args);
      },
      back: (): ReturnType<typeof router.back> => {
        start();
        return router.back();
      },
    }),
    [router, start],
  );
}
