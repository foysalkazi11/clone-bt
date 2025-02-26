"use client";
import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faBtSpace } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import {
  faChevronRight,
  faDoorOpen,
  faMessage,
} from "@fortawesome/pro-regular-svg-icons";
import { faHome } from "@fortawesome/pro-solid-svg-icons";
import { SPACE_ICON } from "data/spaces";

import styles from "./Breadcrumb.module.scss";
import { GET_BREADCRUMB } from "@graphql/application.graphql";
import { getClient } from "library/apollo/server";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@apollo/client";

const Breadcrumb = (props: Params) => {
  const { tenant, space, room, breakoutRoom, meetup } = props;

  const { profile } = useParams<{ profile: string }>();

  const isHome = space === "home";
  const isRoom = room !== "room";

  const { data, loading } = useQuery(GET_BREADCRUMB, {
    variables: {
      space: space,
      room: isRoom ? room : "",
      meetup,
      bRoom: breakoutRoom,
      chatId: profile,
    },
  });

  // console.log(profile, props, data);

  if (loading) return null;
  const breadcrumb = data?.getBreadCrumb || {
    space: null,
    room: null,
    meetup: null,
    bRoom: null,
    chatUserName: null,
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
          <Icon icon={faBtSpace} size={16} className="mr-1" />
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
              icon={
                SPACE_ICON[breadcrumb.space!?.spaceType.toLocaleUpperCase()]
              }
              size={16}
              className="mr-1"
            />
            {breadcrumb.space!?.name}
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
            <Icon icon={faDoorOpen} size={16} className="mr-1" />
            {breadcrumb.room.name}
          </div>
        </Link>
      )}
      {breadcrumb.chatUserName && (
        <Link
          className={meetup ? "" : styles.active}
          href={`/${tenant}/${space}/chat`}
        >
          <Icon icon={faChevronRight} size={16} />
          <div>
            <Icon icon={faMessage} size={16} className="mr-1" />
            {breadcrumb.chatUserName}
          </div>
        </Link>
      )}
    </div>
  );
};

export default Breadcrumb;
