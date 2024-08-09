"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faChevronRight,
  faDoorClosed,
  faGrid,
} from "@fortawesome/pro-light-svg-icons";
import { faHome } from "@fortawesome/pro-solid-svg-icons";

import Link from "next/link";
import React, { Fragment } from "react";

import styles from "../Header.module.scss";
import { useRoom } from "context/Room.context";
import { useParams, useRouter } from "next/navigation";
import { useSpace } from "context/Space.context";
import { faBtSpace } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBookmark } from "@fortawesome/pro-light-svg-icons";
import pushNotification from "utils/ui/pushNotification";

const Breadcrumb = () => {
  const { tenant, space, room } = useParams<Params>();
  const { _id, name, exitRoom, isRoom } = useRoom();
  const router = useRouter();

  const isHome = space === "home";

  const isTenant = !space;

  if (isTenant) return <Fragment />;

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
        {space && !isHome && (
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
        )}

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
