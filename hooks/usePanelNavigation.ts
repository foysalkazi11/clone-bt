/** To check if navigation is triggered by clicking menu */

import { usePathname } from "next/navigation";
import { useRef, useEffect, useState, useCallback } from "react";
import { useMediaQuery } from "./interface/useMediaQuery";
import { useSpaceDispatch } from "./useSpace";
import { TPanel } from "app/[tenant]/[spaceType]/[space]/(thread)/layout.reducer";

/**
 *
 * @param panel - panel to be visible after navigation
 * @returns
 */
const usePanelNavigation = (panel: keyof TPanel) => {
  const [triggered, setTriggered] = useState(false);
  const isMobile = useMediaQuery("md");

  const dispatch = useSpaceDispatch();
  const navigatePanel = useCallback(() => {
    dispatch({
      type: "SET_SPACE_INFO",
      payload: {
        panel: {
          left: false,
          center: false,
          right: false,
          [panel]: true,
        },
      },
    });
  }, [dispatch, panel]);

  const pathname = usePathname();
  // const previousPath = useRef(pathname);

  const isTriggered = useRef(false);
  useEffect(() => {
    if (isTriggered.current && isMobile) {
      navigatePanel();
      isTriggered.current = false;
    }
  }, [isMobile, navigatePanel, pathname]);

  return (link?: string) => {
    /** Skipping navigation handling on desktop */
    if (!isMobile) return;
    /** If we click on the same menu link which is already activated then we directly open the right panel */
    if (link && pathname === link) return navigatePanel();
    isTriggered.current = true;
  };
};

export default usePanelNavigation;
