import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import React, { Fragment, useEffect } from "react";

import styles from "../Sidemenu.module.scss";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
import { useApolloClient, useQuery } from "@apollo/client";
import { faFolders, faHome, faUsers } from "@fortawesome/pro-light-svg-icons";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import Link from "next/link";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import { NotificationsQuery } from "@type/graphql";
import { resetNotification } from "@graphql/cache/_notification";
import { SPACE_ICON } from "data/spaces";
import { LIBRARY_MENU, SETTINGS_MENU, TLink, TSpaceType } from "data/menu";
import { usePathname } from "next/navigation";

interface MenuLinkProps {
  activeMenu: string;
  space?: string;
  spaceType: TSpaceType;
}

export const SpaceMenu = () => {
  const { id, isHome } = useSpace();
  const { data: spaces } = useQuery(GET_MY_SPACES);
  return (
    <Fragment>
      <MenuHref title="Spaces Home" link={`space/home/participants`} icon={faHome} active={isHome} />
      {spaces?.getMySpaces?.map((space) => (
        <MenuHref
          key={space.slug}
          title={space.name}
          link={`${space.spaceType.toLowerCase()}/${space.slug}/participants`}
          icon={SPACE_ICON[space.spaceType]}
          active={id === space.slug}
        />
      ))}
    </Fragment>
  );
};

type TMenuKey = keyof NotificationsQuery["listNotification"];
const LibraryMenu = (props: MenuLinkProps) => {
  const { activeMenu, spaceType } = props;

  const { id } = useSpace();
  const { data: archives } = useQuery(GET_ARCHIVES, { variables: { spaceId: id }, skip: !id });

  const { cache } = useApolloClient();
  const notification = cache.readQuery({
    query: NOTIFICATIONS,
    variables: {
      input: {
        space: id,
      },
    },
  });

  return (
    <Fragment>
      {archives?.getAllSpaceArchives?.map((archive) => (
        <MenuHref
          key={archive._id}
          title={archive.archiveName}
          link={`${id}/archive/${archive._id}`}
          icon={faFolders}
          active={false}
        />
      ))}
      {LIBRARY_MENU.map((menu) => (
        <MenuHref
          key={menu.link}
          title={menu.title}
          link={`${spaceType}/${id}/${menu.link}`}
          icon={menu.icon}
          active={menu.link === activeMenu}
          notification={notification?.listNotification ? notification?.listNotification[menu.link as TMenuKey] : 0}
          onResetNotification={() => resetNotification(cache, id, menu.link as any)}
        />
      ))}
    </Fragment>
  );
};

export const SettingsMenu = ({ activeMenu, spaceType, space }: MenuLinkProps) => {
  return SETTINGS_MENU[spaceType].map((menu) => (
    <MenuHref
      key={menu.link}
      title={menu.title}
      link={`${spaceType}/${space}/${menu.link}`}
      icon={menu.icon}
      active={menu.link === activeMenu}
    />
  ));
};

interface MenuHrefProps extends TLink {
  notification?: any;
  active: boolean;
  /** Slug for specific space details */
  slug?: string;
  onResetNotification?: any;
}
const MenuHref = (props: MenuHrefProps) => {
  const pathname = usePathname();
  const { tenant, panel } = useSpace();
  const dispatch = useSpaceDispatch();
  const { title, link, icon, active, notification, onResetNotification } = props;

  // useEffect(() => {
  //   if (!window.matchMedia("(min-width: 768px)").matches) {
  //     dispatch({
  //       type: "SET_SPACE_INFO",
  //       payload: {
  //         panel: {
  //           left: false,
  //           center: true,
  //           right: true,
  //         },
  //       },
  //     });
  //   }
  // }, [dispatch, pathname]);

  return (
    <Link
      href={`/${tenant}/${link}`}
      className={`${styles.menu__item} ${active ? styles["menu__item--active"] : ""} `}
      onClick={() => {
        onResetNotification();
      }}
    >
      <div className={styles.menu__link}>
        <Icon icon={icon} size={20} color="#fd5109" />
        {title}
      </div>
      {notification && +notification !== 0 ? <span className={styles.menu__notification}>{notification}</span> : ""}
    </Link>
  );
};

export default LibraryMenu;
