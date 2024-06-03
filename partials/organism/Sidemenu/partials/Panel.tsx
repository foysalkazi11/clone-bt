"use client";

import { useSpace, useSpaceDispatch } from "context/Space.context";
import React, { useState } from "react";
import PanelWrapper from "@atomic/molecules/Panel/Panel.component";
import {
  faBooks,
  faCircleArrowDown,
  faCircleArrowUp,
  faGear,
  faGrid,
  faHome,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import useSwipe from "library/swipeable";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { useUser } from "context/Auth.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next-nprogress-bar";
import Link from "next/link";
import routes from "routes";
import AddToArchive from "./Archive";

import styles from "../Sidemenu.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { usePathname, useSearchParams } from "next/navigation";

const PARENT_MENU_ICONS = {
  Spaces: faGrid,
  Library: faBooks,
  Settings: faGear,
};

const PARENT_MENU = ["Spaces", "Library", "Settings"] as const;
type TMenuType = (typeof PARENT_MENU)[number];

interface PanelProps {
  isHome: boolean;
  params: Params;
  children: React.ReactNode;
}

const Panel = (props: PanelProps) => {
  const { children, params, isHome } = props;
  const { tenant, space, spaceType } = params;

  const { panel } = useSpace();
  const dispatch = useSpaceDispatch();

  const { image } = useUser();

  const router = useRouter();
  const pathName = usePathname();
  const queryParams = useSearchParams();

  console.log(window.location.href);
  const navigation = useNavigation();
  const isMobile = useMediaQuery("md");

  const [open, setOpen] = useState<TMenuType>(isHome ? "Spaces" : "Library");
  const isLibrary = open === "Library";

  const handlers = useSwipe({
    onSwipedLeft: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "left" });
    },
  });

  return (
    <PanelWrapper
      always
      width="17%"
      icon={PARENT_MENU_ICONS[open]}
      open={panel.left}
      onToggle={() =>
        dispatch({
          type: "TOGGLE_PANEL",
          payload: "left",
        })
      }
    >
      <div className={styles.menu}>
        <header className={styles.menu__header}>
          <h3>
            <Icon icon={faCircleArrowDown} size={24} color="#fd5109" />
            {open}
          </h3>
          <span>
            {isLibrary && <AddToArchive />}
            {open === "Spaces" ? (
              <Link
                href={`/${tenant}/${spaceType}/${space}/${routes.settings.space.createSpace}`}
              >
                <IconButton icon={faPlus} variant="outline" />
              </Link>
            ) : null}
            {isMobile && (
              <Link
                href={
                  isHome
                    ? navigation.toTenant()
                    : navigation.toSpace({ space: "home", spaceType: "space" })
                }
              >
                <Icon
                  className="ml-20"
                  icon={isHome ? faHome : faBtHub}
                  color="primary"
                  size={24}
                />
              </Link>
            )}
          </span>
        </header>
        {children}
        <footer className={styles.menu__footer}>
          {PARENT_MENU.filter((menu) => menu !== open).map((menu) => (
            <button
              key={menu}
              onClick={() =>
                router.push(
                  navigation.toSpace({ queryParams: { panel: menu } }),
                )
              }
            >
              <Icon icon={faCircleArrowUp} size={24} color="#707070" />
              {menu}
            </button>
          ))}
          {isMobile && (
            <button
              onClick={() =>
                router.push(navigation.toTenant(routes.userProfile))
              }
            >
              <Avatar size={24} src={image} />
              Profile
            </button>
          )}
        </footer>
      </div>
    </PanelWrapper>
  );
};

export default Panel;
