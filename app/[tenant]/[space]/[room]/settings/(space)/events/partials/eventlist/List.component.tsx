import { useQuery } from "@apollo/client";
import { formatDistance } from "date-fns";
import Link from "next/link";
import React, { Fragment, useMemo, useState } from "react";

import styles from "./List.module.scss";
import { useSpace } from "context/Space.context";
import Options from "@atomic/molecules/options/Options.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

interface EventListProps {
  showForm: () => void;
}

const EventList = ({ showForm }: EventListProps) => {
  const { id } = useSpace();
  // const { data } = useQuery(GET_SPACE_EVENTS, {
  //   variables: {
  //     spaceId: id,
  //   },
  // });
  const data: any = {};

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
        {data?.getAllSpaceEventsForASpace.map((event: any) => (
          <Event key={event._id} {...event} />
        ))}
      </section>
    </Fragment>
  );
};

type TEvent = any;
const Event = (props: TEvent) => {
  const {
    _id,
    name,
    description,
    tickets = [],
    createdAtStringType,
    duration,
  } = props;

  const { id } = useSpace();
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
    <div className={styles.event}>
      <h3>
        <Link href={`/spaces/${id}/settings/events/?id=${_id}`}>{name}</Link>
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
