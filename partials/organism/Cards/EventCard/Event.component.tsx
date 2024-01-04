import React from "react";

import styles from "./Event.module.scss";
import { EventsQuery } from "@type/graphql";

type Event = EventsQuery["getAllSpaceEventSuggestions"][0];
const EventCard = (props: Event) => {
  const { name } = props;
  return (
    <div className={styles.event}>
      <div className={styles.event__hero}>
        <img src="/background/juices.png" alt="Card" />
        <button className={styles.action__join}>$99.00</button>
      </div>
      <div className={styles.event__content}>
        <span>Nov 12 - Dec 10, 2020 7:00pm | 6 Sessions</span>
        <h5>{name}</h5>
      </div>
    </div>
  );
};

export default EventCard;
