"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import React, { Fragment } from "react";

import styles from "../Header.module.scss";
import { useRoom } from "context/Room.context";
import { SpaceQuery } from "@type/graphql";
import { useTenant } from "context/Tenant.context";

interface BreadcrumbProps {
  isHome: boolean;
  space: SpaceQuery["getSpaceById"];
}
const Breadcrumb = (props: BreadcrumbProps) => {
  const { isHome, space } = props;
  const { id, name, exitRoom, isRoom } = useRoom();
  const { id: tenant } = useTenant();
  return (
    <Fragment>
      {!isHome && (
        <button onClick={exitRoom}>
          <Link
            className={isRoom ? "" : styles.active}
            href={`/${tenant}/${space.spaceType.toLowerCase()}/${space.slug}/participants`}
          >
            <Icon icon={faChevronRight} size={16} />
            {space?.name}
          </Link>
        </button>
      )}
      {id && (
        <Link className={styles.active} href={"#"}>
          <Icon icon={faChevronRight} size={16} />
          {name}
        </Link>
      )}
    </Fragment>
  );
};

export default Breadcrumb;
