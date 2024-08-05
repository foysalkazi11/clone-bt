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
import { useParams, useSearchParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { faBtSpace } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

const Breadcrumb = () => {
  const searchParams = useSearchParams();
  const messagePointer = searchParams.get(SearchParams.MESSAGE_POINTER) ?? "";
  const roomId = searchParams.get("room") ?? "";

  const { tenant, space, spaceType } = useParams<Params>();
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
          <div>
            <Icon icon={faBtSpace} size={16} className="mr-5" />
            Space Hub
          </div>
        </Link>
        {!isHome && (
          <button onClick={exitRoom}>
            <Link
              className={isRoom ? "" : styles.active}
              href={`/${tenant}/${spaceType}/${space}/participants`}
            >
              <Icon icon={faChevronRight} size={16} />
              <div>
                <Icon icon={faGrid} size={16} className="mr-5" />
                {space}
              </div>
            </Link>
          </button>
        )}
        {id ||
          (roomId && (
            <Link
              href={`/${tenant}/${spaceType}/${space}/participants?room=${id || roomId}`}
            >
              <Icon icon={faChevronRight} size={16} />
              <div>
                <Icon icon={faDoorClosed} size={16} className="mr-5" />
                {id || roomId}
              </div>
            </Link>
          ))}
        {messagePointer && (
          <Link href={"#"}>
            <Icon icon={faChevronRight} size={16} />
            {messagePointer}
          </Link>
        )}
      </div>
    </Fragment>
  );
};

export default Breadcrumb;
