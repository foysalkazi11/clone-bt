"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import React from "react";

import styles from "../Header.module.scss";
import { useRoom } from "context/Room.context";

const Breadcrumb = () => {
  const { id, name } = useRoom();
  return id ? (
    <Link className={styles.active} href={"#"}>
      <Icon icon={faChevronRight} size={16} />
      {name}
    </Link>
  ) : (
    <></>
  );
};

export default Breadcrumb;
