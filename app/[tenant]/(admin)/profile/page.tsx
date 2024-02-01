"use client";

import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import { faSearch, faSliders, faUser } from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_SPACES } from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React from "react";
import routes from "routes";

const Space = ({ params }) => {
  const { data: spaces } = useQuery(GET_ALL_SPACES);
  return (
    <div className="mb-30">
      <div className={styles.hero}>
        <div className={styles.hero__box}>
          <h2>Blending101 Spaces</h2>
          <p>Where you learn to blend life into your lifestyle</p>
        </div>
      </div>
    </div>
  );
};

export default Space;

Space.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};
