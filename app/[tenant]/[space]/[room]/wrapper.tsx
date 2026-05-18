"use client";
import React from "react";

import { faFolders } from "@fortawesome/pro-light-svg-icons";
import {
  SPACE_SETTINGS_MENU,
  LIBRARY_MENU,
  TLink,
  LIBRARY_MENU_FOR_MEET,
  LIBRARY_MENU_FOR_MEET_NOW,
  SETTINGS_MENU_FOR_MEETUP,
} from "data/menu";

import Panel from "@atomic/molecules/Panel/Panel.component";
import { useParams, usePathname, useRouter } from "next/navigation";
import { usePanel } from "context/Panel.context";
import useSwipe from "library/swipeable";
import { useSpace } from "context/Space.context";
import { CartProvider } from "context/Cart.context";
import { CampaignLanding } from "partials/pages/shop/CampaignLanding.component";
import { ShopStorefront } from "partials/pages/shop/ShopStorefront.component";
import { useTenant } from "context/Tenant.context";
import HubRightPanel from "partials/pages/hub/HubRightPanel";

import styles from "./wrapper.module.scss";
import { useMeetupContext } from "context/Meetup.context";
import { SpaceType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useMeetupActions } from "@av-meetup-react/contexts";
import { faMirror } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import {
  faCommentLines as faCommentLinesLight,
  faFolders as faFoldersLight,
  faFileCircleCheck as faFileCircleCheckLight,
  faBagShopping as faBagShoppingLight,
  // faMirror as faMirrorLight,
} from "@fortawesome/pro-light-svg-icons";
import {
  faCommentLines,
  faFileCircleCheck,
  faBagShopping,
} from "@fortawesome/pro-solid-svg-icons";

const StreamLayout = ({ children }: any) => {
  const { right, left, rightIcon, toggle, closePanel, shopStorefrontOpen, shopCampaignId, openShop, closeShop } = usePanel();
  const { slug: tenantSlug } = useTenant();
  const params = useParams<Params & { project: string }>();
  const rightPanel = useSwipe({
    onSwipedRight: () => toggle("right"),
  });
  const {
    space: { spaceType },
  } = useSpace();
  const { userMeetupStatus, isMeetup } = useMeetupContext();

  const navigate = useNavigation();
  const isRoom = params?.room !== "room";
  const router = useRouter();
  const pathname = usePathname();
  const isSettings = pathname.includes("/settings");
  const isHub = params?.room === routes.library.hub;
  const meetupActions = useMeetupActions();
  const isTablet = useMediaQuery("lg");
  const isMobile = useMediaQuery("md");

  if (isMeetup && !userMeetupStatus?.isJoined) return null;
  if (pathname.includes("/shelves")) return children;
  if (pathname.includes("/canvas")) return children;

  const togglePanel = () => {
    if (isMeetup && pathname.includes("/mirror") && right) {
      toggle("right");
      if (left && isTablet && !isMobile) closePanel("left");
      const streamRoute = navigate.toSpace(
        {
          page: routes.library_meetup.stream,
        },
        isRoom,
        isMeetup,
      );
      //actions.applyPreviewChanges();
      meetupActions.resume();
      router.push(streamRoute);
    } else {
      toggle("right");
      if (left && isTablet && !isMobile) closePanel("left");
    }
  };

  const iconResult = (shopCampaignId || shopStorefrontOpen)
    ? { icon: faBagShoppingLight, iconSolid: faBagShopping }
    : getIcon(pathname, params, spaceType);

  const panelChildren = shopCampaignId ? (
    <CartProvider>
      <CampaignLanding
        campaignId={shopCampaignId}
        tenant={tenantSlug}
        sourceType="stream"
        onBack={() => openShop()}
      />
    </CartProvider>
  ) : shopStorefrontOpen ? (
    <CartProvider>
      <ShopStorefront params={params as { tenant: string; space: string; room: string }} />
    </CartProvider>
  ) : isHub ? (
    <HubRightPanel />
  ) : (
    children
  );

  const content = (
    <div className={styles.rightPanel} {...rightPanel}>
      {panelChildren}
    </div>
  );

  if (isSettings) {
    return content;
  }

  return (
    <Panel
      width={isHub || right ? "33%" : "0%"}
      icon={iconResult?.icon}
      iconSolid={iconResult?.iconSolid}
      always={!params.project}
      direction="right"
      open={isHub || right}
      showFloatButton={!isHub}
      onToggle={isHub ? undefined : togglePanel}
    >
      {content}
    </Panel>
  );
};

export default StreamLayout;

function getIcon(pathname: string, params: Params, spaceType: SpaceType) {
  // Archives Menu
  if (pathname.includes("/archive")) {
    if (pathname.includes("/comments")) {
      const item = findMenu({
        menus: LIBRARY_MENU_FOR_MEET, // Changed to appropriate menu
        pathname,
        splitter: "comments",
      });
      return {
        icon: item?.icon || faCommentLinesLight,
        iconSolid: item?.iconSolid || faCommentLines,
      };
    }
    const item = findMenu({
      menus: LIBRARY_MENU_FOR_MEET,
      pathname,
      splitter: "archive",
    });
    return {
      icon: item?.icon || faFoldersLight,
      iconSolid: item?.iconSolid || faFolders,
    };
  }

  // Mirror Menu
  if (pathname.includes("/mirror")) {
    const item = findMenu({
      menus: LIBRARY_MENU_FOR_MEET_NOW,
      pathname,
      splitter: params.meetup,
    });
    return {
      icon: item?.icon || faMirror,
      iconSolid: item?.iconSolid || faMirror,
    };
  }

  // Room Panel
  if (params.room && params.room !== "room") {
    const item = findMenu({
      menus: LIBRARY_MENU,
      pathname,
      splitter: params.room,
    });
    return {
      icon: item?.icon || faFileCircleCheckLight,
      iconSolid: item?.iconSolid || faFileCircleCheck,
    };
  }
  // Meetup Panel
  else if (params.meetup) {
    const item = findMenu({
      menus: [...LIBRARY_MENU_FOR_MEET_NOW, ...SETTINGS_MENU_FOR_MEETUP],
      pathname,
      splitter: params.meetup,
    });
    return {
      icon: item?.icon || faFileCircleCheckLight,
      iconSolid: item?.iconSolid || faFileCircleCheck,
    };
  }
  // Direct Message Panel
  else if (params.chat) {
    const item = findMenu({
      menus: LIBRARY_MENU,
      pathname,
      splitter: `${params.chat}/conversation`,
    });
    return {
      icon: item?.icon || faFileCircleCheckLight,
      iconSolid: item?.iconSolid || faFileCircleCheck,
    };
  }
  // Settings
  else if (pathname.includes("/settings")) {
    const item = findMenu({
      menus: SPACE_SETTINGS_MENU[spaceType],
      pathname,
      splitter: "settings",
    });
  }
  // Space Message Panel
  else {
    return findMenu({
      menus: LIBRARY_MENU,
      pathname,
      splitter: params.space,
    });
  }
}
interface IFindMenu {
  menus: TLink[];
  pathname: string;
  splitter: string;
}
function findMenu(args: IFindMenu) {
  const { menus, pathname, splitter } = args;
  const activeMenu = pathname.split(`${splitter}/`)[1];
  const item = menus.find((item) => activeMenu?.startsWith(item.link));
  return item;
}
