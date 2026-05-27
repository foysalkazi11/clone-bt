"use client";

import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useParams, usePathname, useRouter } from "next/navigation";
import React, {
  PropsWithChildren,
  createContext,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useSpace } from "./Space.context";
import routes from "routes";

const LAST_HUB_DATE_KEY = "lastHubDate";

interface IPanelState {
  left: boolean;
  center: boolean;
  right: boolean;
  rightIcon: TFontawesomeIcon | null;
}
const DEFAULT_PANEL_STATE = {
  left: true,
  center: true,
  right: true,
  rightIcon: null,
};

const openCenterPanelInHub = ["/stream", "/archive", "/participants", "/blogs"];
const isPathExist = (pathname: string) =>
  openCenterPanelInHub.some((path) => pathname.includes(path));

interface IPanelContext extends IPanelState {
  /**
   * It changes the whole panel state. It should be used for mobile version only. We will be able to switch to one single panel and the other panel will always be minimized
   * @param panel the panel to be navigated
   * @param link the link to compare if we are on the same url or the url is getting changed
   * @returns
   */
  navigate: (panel: TPanel, link?: string) => void;
  /**
   * It independently toggles the panels. It doesn't care about the other panel states. We will be only able to change the passed panel state
   * @param panel the panel to be toggled
   */
  toggle: (panel: TPanel) => void;
  openPanel: (panel: TPanel) => void;
  closePanel: (panel: TPanel) => void;
  /** Shop overlay for event space right panel — avoids parallel route navigation issues */
  shopStorefrontOpen: boolean;
  shopCampaignId: string | null;
  openShop: (campaignId?: string) => void;
  closeShop: () => void;
}

const DEFAULT_PANEL_CONTEXT: IPanelContext = {
  ...DEFAULT_PANEL_STATE,
  navigate: () => {},
  toggle: () => {},
  openPanel: () => {},
  closePanel: () => {},
  shopStorefrontOpen: false,
  shopCampaignId: null,
  openShop: () => {},
  closeShop: () => {},
};
const PanelContext = createContext(DEFAULT_PANEL_CONTEXT);

const PanelProvider = (prop: PropsWithChildren) => {
  const isTriggered = useRef<TPanel | null>(null);
  const { isHome, space } = useSpace();
  const { meetup, breakoutRoom, tenant, space: spaceSlug, room } = useParams<Params>();
  const pathname = usePathname();
  const router = useRouter();

  // Read admin setting — defaults to "hub" when absent
  const defaultCenterPanel = (
    (space.hubSettingInfo?.settings as Record<string, unknown> | undefined)
      ?.defaultCenterPanel as string | undefined
  ) ?? 'hub';

  // First-daily-visit: auto-land on the admin-configured default panel.
  useEffect(() => {
    if (!tenant || !spaceSlug || !room || meetup || breakoutRoom) return;
    const today = new Date().toDateString();
    const lastDate = typeof window !== "undefined"
      ? localStorage.getItem(LAST_HUB_DATE_KEY)
      : null;
    if (lastDate !== today) {
      localStorage.setItem(LAST_HUB_DATE_KEY, today);
      const targetPage = defaultCenterPanel === 'stream'
        ? routes.library.stream
        : routes.library.hub;
      const targetPath = `/${tenant}/${spaceSlug}/${room}/${targetPage}`;
      if (!pathname.endsWith(`/${targetPage}`)) {
        router.replace(targetPath);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tenant, spaceSlug, room]);
  // const isMobile = useMediaQuery("md");
  const isTablet = useMediaQuery("lg");

  const [state, setState] = useState({
    ...DEFAULT_PANEL_STATE,
    // left: !Boolean(meetup || breakoutRoom),
  });

  const [shopStorefrontOpen, setShopStorefrontOpen] = useState(false);
  const [shopCampaignId, setShopCampaignId] = useState<string | null>(null);
  const openShop = useCallback((campaignId?: string) => {
    setShopStorefrontOpen(true);
    setShopCampaignId(campaignId ?? null);
  }, []);
  const closeShop = useCallback(() => {
    setShopStorefrontOpen(false);
    setShopCampaignId(null);
  }, []);

  useLayoutEffect(() => {
    if (isTablet) {
      setState((prev) => ({
        ...prev,
        left: false,
        center: true,
        right: false,
      }));
    }
  }, [isTablet]);

  /** Handling mobile panel navigation */
  const navigatePanel = useCallback(
    (panel: TPanel) => {
      // console.log("navigatePanel", panel);
      if (isHome && isPathExist(pathname)) {
        let panelToClose: TPanel = panel;
        if (panel === "left") {
          panelToClose = "right";
        }
        if (panel === "right") {
          panelToClose = "left";
        }
        closePanel(panelToClose);
      } else {
        setState((prev) => ({
          ...prev,
          left: false,
          center: false,
          right: false,
          [panel]: true,
        }));
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isHome, pathname],
  );

  const toggle = (panel: TPanel) => {
    // console.log("togglePanel", panel);
    setState({
      ...state,
      [panel]: !state[panel],
    });
  };

  const openPanel = useCallback((panel: TPanel) => {
    // console.log("openPanel", panel);

    setState((prev) => ({
      ...prev,
      [panel]: true,
    }));
  }, []);

  const closePanel = useCallback((panel: TPanel) => {
    // console.log("closePanel", panel);
    setState((prev) => ({
      ...prev,
      [panel]: false,
    }));
  }, []);

  useEffect(() => {
    if (isTriggered.current && isTablet) {
      navigatePanel(isTriggered.current);
      isTriggered.current = null;
    }
  }, [isTablet, navigatePanel, pathname]);

  const navigate = (panel: TPanel, link?: string) => {
    // console.log({ panel, link, pathname });

    /** Skipping navigation handling on desktop */
    if (!isTablet) return;
    /** If we click on the same menu link which is already activated then we directly open the right panel */
    if (link && pathname === link) return navigatePanel(panel);
    /** If we are visiting a different page */
    isTriggered.current = panel;
  };

  return (
    <PanelContext.Provider
      value={{ ...state, navigate, toggle, openPanel, closePanel, shopStorefrontOpen, shopCampaignId, openShop, closeShop }}
    >
      {prop.children}
    </PanelContext.Provider>
  );
};

export default PanelProvider;

export const usePanel = () => React.useContext(PanelContext);

type TPanel = keyof IPanelState;
