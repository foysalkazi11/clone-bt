import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "hooks/useSpace";
import React, { Fragment } from "react";

import styles from "../Sidemenu.module.scss";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
import { useQuery } from "@apollo/client";
import { faFolders, faHome, faUsers } from "@fortawesome/pro-light-svg-icons";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import Link from "next/link";
import { LIBRARY_MENU, SETTINGS_MENU, TLink } from "routes";

interface MenuLinkProps {
  activeMenu: string;
}

export const SpaceMenu = () => {
  const { id, isHome } = useSpace();
  const { data: spaces } = useQuery(GET_MY_SPACES);
  return (
    <Fragment>
      <MenuHref title="Spaces Home" link="meetups" slug="home" icon={faHome} active={isHome} />
      {spaces?.getMySpaces?.map((space) => (
        <MenuHref
          key={space.slug}
          slug={space.slug}
          title={space.name}
          link="participants"
          icon={faUsers}
          active={id === space.slug}
        />
      ))}
    </Fragment>
  );
};

const LibraryMenu = (props: MenuLinkProps) => {
  const { activeMenu } = props;

  const { id } = useSpace();
  const { data: archives } = useQuery(GET_ARCHIVES, { variables: { spaceId: id }, skip: !id });

  return (
    <Fragment>
      {archives?.getAllSpaceArchives?.map((archive) => (
        <MenuHref
          key={archive._id}
          title={archive.archiveName}
          link={`archive/${archive._id}`}
          icon={faFolders}
          active={false}
        />
      ))}
      {LIBRARY_MENU.map((menu) => (
        <MenuHref
          key={menu.link}
          title={menu.title}
          link={menu.link}
          icon={menu.icon}
          active={menu.link === activeMenu}
          notification={2}
        />
      ))}
    </Fragment>
  );
};

export const SettingsMenu = ({ activeMenu }: MenuLinkProps) =>
  SETTINGS_MENU.map((menu) => (
    <MenuHref key={menu.link} title={menu.title} link={menu.link} icon={menu.icon} active={menu.link === activeMenu} />
  ));

interface MenuHrefProps extends TLink {
  notification?: number;
  active: boolean;
  /** Slug for specific space details */
  slug?: string;
}
const MenuHref = (props: MenuHrefProps) => {
  const { title, link, slug, icon, active, notification } = props;
  const { id } = useSpace();
  console.log(id);
  return (
    <Link
      href={`/blending/${slug || id}/${link}`}
      className={`${styles.menu__item} ${active ? styles["menu__item--active"] : ""} `}
    >
      <div className={styles.menu__link}>
        <Icon icon={icon} size={20} color="#fd5109" />
        {title}
      </div>
      {notification && <span className={styles.menu__notification}>{notification}</span>}
    </Link>
  );
};

export default LibraryMenu;
