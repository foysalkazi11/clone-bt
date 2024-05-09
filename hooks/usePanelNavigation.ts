/** To check if navigation is triggered by clicking menu */

import { usePathname } from "next/navigation";
import { useRef, useEffect } from "react";
import { useMediaQuery } from "./interface/useMediaQuery";
import { useSpaceDispatch } from "./useSpace";
import { TPanel } from "app/[tenant]/[spaceType]/[space]/layout.reducer";

/**
 *
 * @param panel - panel to be visible after navigation
 * @returns
 */
const usePanelNavigation = (panel: keyof TPanel) => {
  const isTriggered = useRef(false);
  const pathname = usePathname();
  const isMobile = useMediaQuery("md");
  const dispatch = useSpaceDispatch();

  useEffect(() => {
    if (isTriggered.current && isMobile) {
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
      isTriggered.current = false;
    }
  }, [dispatch, isMobile, panel, pathname]);

  return () => {
    if (isMobile) isTriggered.current = true;
  };
};

export default usePanelNavigation;
