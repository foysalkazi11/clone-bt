"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { faHome } from "@fortawesome/pro-solid-svg-icons";

import Link from "next/link";
import React, { Fragment } from "react";

import styles from "../Header.module.scss";
import { useRoom } from "context/Room.context";
import { SpaceQuery } from "@type/graphql";
import { useTenant } from "context/Tenant.context";
import { useParams } from "next/navigation";
import { useSpace } from "context/Space.context";

const Breadcrumb = () => {
  const { tenant, space, spaceType } = useParams<Params>();
  const {
    space: { name: spaceName },
  } = useSpace();
  console.log(useSpace());
  const { id, name, exitRoom, isRoom } = useRoom();

  const isTenant = !space && !spaceType;
  const isHome = space === "home" && spaceType === "space";

  if (isTenant) return <Fragment />;

  return (
    <Fragment>
      <div className={styles.header__breadcrumbs}>
        <Link href={`/${tenant}`}>
          <Icon icon={faHome} size={16} />
        </Link>
        <Link
          className={isHome ? styles.active : ""}
          href={`/${tenant}/space/home/participants`}
        >
          <Icon icon={faChevronRight} size={16} />
          Space Hub
        </Link>
        {!isHome && (
          <button onClick={exitRoom}>
            <Link
              className={isRoom ? "" : styles.active}
              href={`/${tenant}/${spaceType}/${space}/participants`}
            >
              <Icon icon={faChevronRight} size={16} />
              {space}
            </Link>
          </button>
        )}
        {id && (
          <Link className={styles.active} href={"#"}>
            <Icon icon={faChevronRight} size={16} />
            {name}
          </Link>
        )}
      </div>
    </Fragment>
  );
};

export default Breadcrumb;
