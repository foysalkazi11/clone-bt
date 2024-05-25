"use client";

import { faCalendarDays, faCircleChevronRight, faPlus, faSearch } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./Meetups.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

const Meetups = () => {
  const [toggler, setToggler] = useState(true);

  return (
    <div className={styles.meetups}>
      <Actionbar title="Meetups">
        <div className={styles.meetupActionButtons}>
          <IconButton variant="outline" icon={faPlus} />
          <IconButton variant="outline" icon={faSearch} />
          <IconButton variant="outline" icon={faCalendarDays} />
        </div>
      </Actionbar>
      <div className={styles.meetups__content}>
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
        <div className={styles.meetups__items}>
          <Meetup />
          <Meetup />
          <Meetup />
        </div>
      </div>
    </div>
  );
};

const Meetup = () => {
  return (
    <div className={styles.meetup}>
      <h3>30 Day Blending Challenge: Season 3</h3>
      <p>Hands on creating Refreshing drink and prepping strategies for busy people.</p>
      <span>Now, Today</span>
      <button>
        Join Now
        <Icon icon={faCircleChevronRight} size={20} />
      </button>
    </div>
  );
};

export default Meetups;
