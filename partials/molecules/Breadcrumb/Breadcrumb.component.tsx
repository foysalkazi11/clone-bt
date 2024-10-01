import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faBtSpace } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { faChevronRight, faDoorOpen } from "@fortawesome/pro-regular-svg-icons";
import { faHome } from "@fortawesome/pro-solid-svg-icons";
import { SPACE_ICON } from "data/spaces";

import styles from "./Breadcrumb.module.scss";
import { GET_BREADCRUMB } from "@graphql/application.graphql";
import { getClient } from "library/apollo/server";
import Link from "next/link";

const Breadcrumb = async (props: Params) => {
  const { tenant, space, room, breakoutRoom, meetup } = props;

  const isHome = space === "home";
  const isRoom = room !== "room";

  const client = getClient();
  const { data } = await client.query({
    query: GET_BREADCRUMB,
    variables: {
      space: space,
      room: isRoom ? room : "",
      meetup,
      bRoom: breakoutRoom,
    },
  });

  const breadcrumb = data.getBreadCrumb || {
    space: null,
    room: null,
    meetup: null,
    bRoom: null,
  };

  return (
    <div className={styles.breadcrumbs}>
      <Link href={`/${tenant}`}>
        <Icon icon={faHome} size={16} />
      </Link>
      <Link
        className={isHome ? styles.active : ""}
        href={`/${tenant}/home/meetups`}
      >
        <Icon icon={faChevronRight} size={16} />
        <div>
          <Icon icon={faBtSpace} size={16} className="mr-5" />
          Space Hub
        </div>
      </Link>
      {!isHome && (
        <Link
          className={Boolean(room || meetup) ? "" : styles.active}
          href={`/${tenant}/${space}/participants`}
        >
          <Icon icon={faChevronRight} size={16} />
          <div>
            <Icon
              icon={SPACE_ICON[breadcrumb.space.spaceType.toLocaleUpperCase()]}
              size={16}
              className="mr-5"
            />
            {breadcrumb.space.name}
          </div>
        </Link>
      )}
      {isRoom && breadcrumb.room && (
        <Link
          className={meetup ? "" : styles.active}
          href={`/${tenant}/${space}/rooms/${room}/participants`}
        >
          <Icon icon={faChevronRight} size={16} />
          <div>
            <Icon icon={faDoorOpen} size={16} className="mr-5" />
            {breadcrumb.room.name}
          </div>
        </Link>
      )}
    </div>
  );
};

export default Breadcrumb;
