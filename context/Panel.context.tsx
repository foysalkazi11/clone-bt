"use client";

import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePathname } from "next/navigation";
import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

interface IPanelState {
  left: boolean;
  center: boolean;
  right: boolean;
}
const DEFAULT_PANEL_STATE = {
  left: true,
  center: true,
  right: true,
};

interface IPanelContext extends IPanelState {
  navigate: (panel: keyof IPanelState, link?: string) => void;
  onToggle: (panel: keyof IPanelState) => void;
}

const DEFAULT_PANEL_CONTEXT: IPanelContext = {
  ...DEFAULT_PANEL_STATE,
  navigate: () => {},
  onToggle: () => {},
};

const PanelContext = createContext(DEFAULT_PANEL_CONTEXT);

const PanelProvider = (prop: PropsWithChildren) => {
  const isTriggered = useRef(false);
  const [state, setState] = useState(DEFAULT_PANEL_STATE);

  const pathname = usePathname();
  const isMobile = useMediaQuery("md");

  const navigatePanel = useCallback((panel: keyof IPanelState) => {
    setState({
      left: false,
      center: false,
      right: false,
      [panel]: true,
    });
  }, []);

  useLayoutEffect(() => {
    if (isMobile) {
      setState({
        left: false,
        center: true,
        right: false,
      });
    }
  }, [isMobile]);

  useEffect(() => {
    if (isTriggered.current && isMobile) {
      navigatePanel("right");
      isTriggered.current = false;
    }
  }, [isMobile, navigatePanel, pathname]);

  const onToggle = (panel: keyof IPanelState) => {
    setState({
      ...state,
      [panel]: !state[panel],
    });
  };

  const navigate = (panel: keyof IPanelState, link?: string) => {
    /** Skipping navigation handling on desktop */
    if (!isMobile) return;
    /** If we click on the same menu link which is already activated then we directly open the right panel */
    if (link && pathname === link) return navigatePanel(panel);
    isTriggered.current = true;
  };

  return (
    <PanelContext.Provider value={{ ...state, navigate, onToggle }}>
      {prop.children}
    </PanelContext.Provider>
  );
};

export default PanelProvider;

export const usePanel = () => React.useContext(PanelContext);
