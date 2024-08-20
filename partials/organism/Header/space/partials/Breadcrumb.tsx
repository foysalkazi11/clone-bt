"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { faHome } from "@fortawesome/pro-solid-svg-icons";

import Link from "next/link";
import React, { Fragment } from "react";

import styles from "../Header.module.scss";
import { useRoom } from "context/Room.context";
import { useParams, useRouter } from "next/navigation";
import { faBtSpace } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import pushNotification from "utils/ui/pushNotification";
import { useQuery } from "@apollo/client";
import { GET_BREADCRUMB } from "@graphql/application.graphql";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { SPACE_ICON } from "data/spaces";
import { faDoorOpen } from "@fortawesome/pro-regular-svg-icons";

const Breadcrumb = () => {
  const params = useParams<Params>();
  const { _id, name, exitRoom, isRoom } = useRoom();
  const router = useRouter();

  const tenant = params.tenant;
  const isHome = params.space === "home";
  const isTenant = !params.space;

  const { data, loading } = useQuery(GET_BREADCRUMB, {
    variables: {
      space: params.space ?? "",
      room: "",
      meetup: "",
      bRoom: "",
    },
    skip: isHome,
  });

  if (isTenant) return <Fragment />;
  if (loading) return <Skeleton height={20} width={350} className="ml-60" />;

  const { space, room, meetup, bRoom } = data?.getBreadCrumb || {
    space: null,
    room: null,
    meetup: null,
    bRoom: null,
  };

  console.log(Boolean(room || meetup));

  return (
    <Fragment>
      <div className={styles.header__breadcrumbs}>
        <Link href={`/${tenant}`}>
          <Icon
            icon={faHome}
            size={16}
            onClick={() =>
              pushNotification({
                title: "Coming Soon",
                body: "Whoohooo",
                icon: "https://bigtopa-bucket.s3.amazonaws.com/blending/logo",
                data: `/blending/professional/participants?pointer=66b5b6a51fac717680a001ca`,
                onClick: (link) => router.push(link),
              })
            }
          />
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
        {space && (
          <Link
            className={Boolean(room || meetup) ? "" : styles.active}
            href={`/${tenant}/${space.slug}/participants`}
          >
            <Icon icon={faChevronRight} size={16} />
            <div>
              <Icon
                icon={SPACE_ICON[space.spaceType.toLocaleUpperCase()]}
                size={16}
                className="mr-5"
              />
              {space.name}
            </div>
          </Link>
        )}
        {room && (
          <button onClick={exitRoom}>
            <Link
              className={meetup ? "" : styles.active}
              href={`/${tenant}/${room.slug}/participants`}
            >
              <Icon icon={faChevronRight} size={16} />
              <div>
                <Icon icon={faDoorOpen} size={16} className="mr-5" />
                {room.name}
              </div>
            </Link>
          </button>
        )}

        {/* {space && !isHome && (
          <button onClick={exitRoom}>
            <Link
              className={isRoom ? "" : styles.active}
              href={`/${tenant}/${space}/participants`}
            >
              <Icon icon={faChevronRight} size={16} />
              <div>
                <Icon icon={faGrid} size={16} className="mr-5" />
                {space}
              </div>
            </Link>
          </button>
        )} */}

        {/* {roomId && (
          <Link href={`/${tenant}/${space}/participants`}>
            <Icon icon={faChevronRight} size={16} />
            <div>
              <Icon icon={faDoorClosed} size={16} className="mr-5" />
              {name}
            </div>
          </Link>
        )} */}
      </div>
    </Fragment>
  );
};

export default Breadcrumb;
