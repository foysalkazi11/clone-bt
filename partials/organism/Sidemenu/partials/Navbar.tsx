import { useSpace } from "hooks/useSpace";
import React, { Fragment } from "react";

import { GET_ARCHIVES } from "@graphql/archive.graphql";
import { useApolloClient, useQuery } from "@apollo/client";
import { faFolders, faHome } from "@fortawesome/pro-light-svg-icons";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import { NotificationsQuery } from "@type/graphql";
import { resetNotification } from "@graphql/cache/_notification";
import { SPACE_ICON } from "data/spaces";
import { LIBRARY_MENU, SETTINGS_MENU, TLink, TSpaceType } from "data/menu";

import Link from "./Link";
import createNumArray from "utils/arrar/createNumArray";
const numberArray = createNumArray(5);

interface MenuLinkProps {
  activeMenu: string;
  space?: string;
  spaceType: TSpaceType;
}

export const SpaceMenu = () => {
  const { id, isHome } = useSpace();
  const { data: spaces, loading } = useQuery(GET_MY_SPACES);

  return (
    <Fragment>
      <Link title="Space Hub" link={`space/home/participants`} icon={SPACE_ICON["space"]} active={isHome} />
      {loading ? (
        <SpaceMenuSkeleton />
      ) : (
        spaces?.getMySpaces?.map((space) => (
          <Link
            key={space.slug}
            title={space.name}
            link={`${space.spaceType.toLowerCase()}/${space.slug}/participants`}
            icon={SPACE_ICON[space.spaceType]}
            active={id === space.slug}
          />
        ))
      )}
    </Fragment>
  );
};

const SpaceMenuSkeleton = () => numberArray.map((num) => <Link.Skeleton key={num} />);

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
        <Link
          key={archive._id}
          title={archive.archiveName}
          link={`${id}/archive/${archive._id}`}
          rightPanel
          icon={faFolders}
          active={false}
        />
      ))}
      {LIBRARY_MENU.map((menu) => (
        <Link
          key={menu.link}
          title={menu.title}
          link={`${spaceType}/${id}/${menu.link}`}
          icon={menu.icon}
          rightPanel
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
    <Link
      key={menu.link}
      title={menu.title}
      link={`${spaceType}/${space}/${menu.link}`}
      icon={menu.icon}
      rightPanel={spaceType !== "space"}
      active={menu.link === activeMenu}
    />
  ));
};

export default LibraryMenu;
