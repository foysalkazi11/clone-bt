import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import EventCard from "@atomic/organism/Cards/EventCard/Event.component";
import { faSearch, faSliders, faUser } from "@fortawesome/pro-regular-svg-icons";
import { GET_GLOBAL_EVENTS } from "@graphql/event.graphql";
import { GET_ALL_SPACES } from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React from "react";
import routes from "routes";

const Space = () => {
  // const { data: spaces } = useQuery(GET_ALL_SPACES);
  // const { data: events } = useQuery(GET_GLOBAL_EVENTS);
  const spaces: any = {},
    events: any = {};
  return (
    <div className="mb-30">
      <div className={styles.hero}>
        <div className={styles.hero__box}>
          <h2>Blending101 Spaces</h2>
          <p>Where you learn to blend life into your lifestyle</p>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.wrapper__data}>
          <div className={styles.menu}>
            <div className={styles.menu__filter}>
              <button className={styles.menu__button}>
                <Icon icon={faSliders} size={16} /> Filter
              </button>
              <button className={styles.menu__search}>
                <Icon icon={faSearch} size={16} />
              </button>
            </div>
            <Link href={routes.spaces.joined} className={styles.menu__button}>
              <Icon icon={faUser} size={16} /> My Spaces
            </Link>
          </div>
          <div className={styles.discovery}>
            <div>
              <h3 className={styles.headline}>Featured Communities</h3>
              <div className="row">
                {spaces?.getAllSpaces?.map((space) => {
                  const { _id, name, members, facilitators } = space;
                  const users = members.length + facilitators.length;
                  return (
                    <div key={_id} className="col-3">
                      <CommunityCard id={_id} name={name} members={users} />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-30 mb-30">
              <h3 className={styles.headline}>Upcoming Events</h3>
              <div className="row">
                {events?.getAllSpaceEventSuggestions?.map((event) => (
                  <div key={event._id} className="col-3">
                    <EventCard {...event} />
                  </div>
                ))}
              </div>
            </div>
          </div>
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
