import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/atoms/IconButton/IconButton.component";
import {
  faLocationDot,
  faStar,
  faClock,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./QuickNavigation.module.scss";
import { useQuery } from "@apollo/client";
import { GET_ALL_RECENT_SPACES } from "@graphql/space.graphql";
import { SPACE_ICON } from "data/spaces";
import { EntityEnum } from "../../../../types/server/graphql";
import { faDoorOpen } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import { useTenant } from "context/Tenant.context";
import routes from "routes";
import { GET_ALL_FAVOURITES } from "@graphql/component/Favourite.graphql";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

const QuickNavigation = ({
  iconButtonProps,
}: {
  iconButtonProps?: IconButtonProps;
}) => {
  const [opened, setOpened] = useState(false);
  return (
    <Tippy
      content={opened ? <Drawer /> : <></>}
      trigger="click"
      interactive
      // onShown={() => setOpened(true)}
      onHide={() => setOpened(false)}
    >
      <IconButton
        icon={faLocationDot}
        variant="outline"
        className="mr-4"
        active={opened}
        onClick={() => setOpened((prev) => !prev)}
        {...iconButtonProps}
      />
    </Tippy>
  );
};

export default QuickNavigation;

const Drawer = () => {
  const { slug: tenant } = useTenant();
  const { data: recent, loading: recentsLoading } = useQuery(
    GET_ALL_RECENT_SPACES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "cache-and-network",
    },
  );
  const { data: favourites, loading: favouritesLoading } = useQuery(
    GET_ALL_FAVOURITES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "cache-and-network",
    },
  );
  const loading = recentsLoading || favouritesLoading;
  return (
    <section className={styles.drawer}>
      <header className={styles.drawer__header}>
        <Icon icon={faLocationDot} size={21} />
        <h2>Quick Nav</h2>
      </header>
      <ul className={["mt-2", styles.drawer__menu].join(" ")}>
        <li style={{ fontWeight: 500 }}>
          <Link href={`/${tenant}/map`}>
            <Icon icon={faDoorOpen} size={20} />
            Spaces Map
          </Link>
        </li>
      </ul>
      <h3 className={styles.drawer__title}>
        Recent <Icon icon={faClock} />
      </h3>
      <ul className={styles.drawer__menu}>
        {loading ? (
          <Skeletons />
        ) : (
          recent?.getAllRecentEntities.spaces.map((space) => {
            const isRoom = space.entityType === EntityEnum.Room;
            const url = isRoom
              ? `/${tenant}/${space.space?.slug}/${routes.library.rooms}/${space.slug}/${routes.library.participants}`
              : `/${tenant}/${space.slug}/${routes.library.participants}`;
            return (
              <li key={space._id}>
                <Link href={url}>
                  <Icon
                    className={styles.link__icon}
                    icon={isRoom ? faDoorOpen : SPACE_ICON[space.spaceType!]}
                    size={20}
                  />
                  {space.name}
                </Link>
              </li>
            );
          })
        )}
      </ul>
      <h3 className={styles.drawer__title}>
        Favorite <Icon icon={faStar} />
      </h3>
      <ul className={styles.drawer__menu}>
        {loading ? (
          <Skeletons />
        ) : (
          favourites?.getAllFavoriteEntities.entities.map((space) => (
            <li key={space._id}>
              <Icon
                className={styles.link__icon}
                icon={
                  space.entityType === EntityEnum.Room
                    ? faDoorOpen
                    : SPACE_ICON[space.spaceType!]
                }
                size={20}
              />
              {space.name}
            </li>
          ))
        )}
      </ul>
    </section>
  );
};

const Skeletons = () => {
  return [1, 2, 3, 4].map((num) => (
    <div key={num} className={styles.linkSkeleton}>
      <Skeleton width={25} height={25} className={styles.linkSkeleton__icon} />
      <div className={styles.linkSkeleton__content}>
        <Skeleton height={25} width={"100%"} />
      </div>
    </div>
  ));
};
