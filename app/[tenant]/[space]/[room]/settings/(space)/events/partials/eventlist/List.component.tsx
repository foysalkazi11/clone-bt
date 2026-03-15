import { formatDistance } from "date-fns";
import React, { Fragment, useMemo, useState } from "react";

import styles from "./List.module.scss";
import { useSpace } from "context/Space.context";
import Options from "@atomic/molecules/options/Options.component";
import ToggleCard from "@atomic/ui/button/tab/toggleCard.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { useSpaceEvents } from "hooks/api/useEvent";
import type { SimpleSpaceEvent } from "@type/graphql";

interface EventListProps {
  showForm: () => void;
  onEditEvent: (event: SimpleSpaceEvent) => void;
}

const EventList = ({ showForm, onEditEvent }: EventListProps) => {
  const { id } = useSpace();
  const { events, loading } = useSpaceEvents(id);

  const [toggler, setToggler] = useState(true);

  return (
    <Fragment>
      <Actionbar title="Events" onSearch={() => {}}>
        <IconButton variant="outline" icon={faPlus} onClick={showForm} />
      </Actionbar>
      <ToggleCard
        noRoute
        toggler={toggler}
        setTogglerFunc={setToggler}
        leftToggleHeading="Scheduled"
        rightToggleHeading="Past"
        headingStyle={{
          padding: "15px 5px",
        }}
      />
      <section className={styles.events}>
        {loading && <p style={{ padding: "16px", color: "var(--text-secondary)" }}>Loading events...</p>}
        {events.map((event) => (
          <Event key={event._id} event={event} onEdit={onEditEvent} />
        ))}
      </section>
    </Fragment>
  );
};

interface EventCardProps {
  event: SimpleSpaceEvent;
  onEdit: (event: SimpleSpaceEvent) => void;
}

const Event = ({ event, onEdit }: EventCardProps) => {
  const {
    name,
    description,
    tickets = [],
    createdAtStringType,
    duration,
  } = event;

  const ticketRange = useMemo(() => {
    let lowest = Number.MAX_VALUE,
      highest = 0;

    tickets &&
      tickets !== null &&
      tickets.forEach((ticket: any) => {
        if (!ticket.price) return;
        if (ticket.price > highest) highest = ticket.price;
        if (ticket.price <= lowest) lowest = ticket.price;
      });

    return lowest === highest ? `$${lowest}` : `$${lowest}-$${highest}`;
  }, [tickets]);

  const date = useMemo(() => {
    const eventDate = new Date(createdAtStringType!);
    const today = new Date();

    return formatDistance(eventDate, today, { addSuffix: true });
  }, [createdAtStringType]);

  return (
    <div className={styles.event} onClick={() => onEdit(event)} style={{ cursor: "pointer" }}>
      <h3>
        {name}
        <Options />
      </h3>
      <p>{description}</p>
      <time>{date}</time>
      <div className={styles.event__info}>
        <span>
          <b>Tickets</b>
          {ticketRange}
        </span>
        <span>
          <b>Duration</b>
          {duration} Days
        </span>
      </div>
    </div>
  );
};

export default EventList;
