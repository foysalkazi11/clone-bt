"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import Meetups from "@atomic/templates/Meetups/Meetups.component";
import { faTableCellsLarge } from "@fortawesome/pro-light-svg-icons";
import { faCalendarDays, faPager, faSearch, faSliders, faUser } from "@fortawesome/pro-solid-svg-icons";
import styles from "./page.module.scss";
import Link from "next/link";
import React from "react";
import routes from "routes";
import { useQuery } from "@apollo/client";
import { GET_MY_SPACES } from "@graphql/space.graphql";

const Space = () => {
  const { data } = useQuery(GET_MY_SPACES);
  return (
    <div className="row">
      <div className="col-2"></div>
      <div className="col-6">
        <div className={styles.wrapper}>
          <div className={styles.menu}>
            <div className={styles.menu__filter}>
              <button className={styles.menu__button}>
                <Icon icon={faSliders} size={16} /> Filter
              </button>
              <button className={styles.menu__search}>
                <Icon icon={faSearch} size={16} />
              </button>
            </div>
            <div className={styles.tabMenu}>
              <Link href={routes.spaces.feeds}>
                <Icon icon={faPager} size={16} /> Feed
              </Link>
              <Link href={routes.spaces.joined}>
                Card <Icon icon={faTableCellsLarge} size={16} />
              </Link>
            </div>
            <Link href={routes.spaces.discovery} className={styles.menu__button}>
              <Icon icon={faCalendarDays} size={16} />
              Discovery
            </Link>
          </div>
          <div className="row">
            {data?.getMySpaces?.map((space) => {
              const { _id, name, members, facilitators, spaceImage } = space;
              const users = members.length + facilitators.length;
              return (
                <div key={_id} className="col-4">
                  <CommunityCard id={_id} name={name} members={users} image={spaceImage as Image} join />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="col-4" style={{ padding: 0 }}>
        <div className={styles.meetups}>
          <Meetups />
        </div>
      </div>
    </div>
  );
};

export default Space;

// Space.meta = {
//   sidebar: true,
//   title: "Space",
//   icon: "/icons/home.svg",
// };
