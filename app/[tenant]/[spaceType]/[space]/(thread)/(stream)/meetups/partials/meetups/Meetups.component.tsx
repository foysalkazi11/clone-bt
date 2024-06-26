"use client";

import {
  faCalendarDays,
  faCircleChevronRight,
  faPlus,
  faSearch,
} from "@fortawesome/pro-regular-svg-icons";
import React, { useMemo, useState } from "react";
import styles from "./Meetups.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCirclePlay,
  faCalendarDays as faCalendarDaysLight,
} from "@fortawesome/pro-light-svg-icons";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { MeetupPanel } from "../../page";
import { useRouter } from "next/navigation";

type MeetupProps = {
  changePanel?: (panel: MeetupPanel) => void;
};
const Meetups = ({ changePanel = () => {} }: MeetupProps) => {
  const [toggler, setToggler] = useState(true);
  const router = useRouter();

  const menu: TMenu[] = useMemo(
    () => [
      {
        title: "Meetup Now",
        icon: faCirclePlay,
        handler: () => router.push("meetups/234234/stream"),
      },
      {
        title: "Schedule",
        icon: faCalendarDaysLight,
        handler: () => changePanel("schedule"),
      },
    ],
    [changePanel, router],
  );

  return (
    <div className={styles.meetups}>
      <Actionbar title="Meetups">
        <div className={styles.meetupActionButtons}>
          <Menu items={menu}>
            <IconButton variant="outline" icon={faPlus} />
          </Menu>
          <IconButton variant="outline" icon={faSearch} />
          {/* <IconButton variant="outline" icon={faCalendarDays} /> */}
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
          <Meetup changePanel={changePanel} />
          <Meetup changePanel={changePanel} />
          <Meetup changePanel={changePanel} />
        </div>
      </div>
    </div>
  );
};

const Meetup = ({ changePanel = () => {} }: MeetupProps) => {
  return (
    <div className={styles.meetup}>
      <h3>30 Day Blending Challenge: Season 3</h3>
      <p>
        Hands on creating Refreshing drink and prepping strategies for busy
        people.
      </p>
      <span>Now, Today</span>
      <MeetupButton onClick={() => changePanel("mirror")} />
    </div>
  );
};

type MeetupButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  butText?: string;
};

export const MeetupButton = ({
  butText = "Join Now",
  ...props
}: MeetupButtonProps) => {
  return (
    <button {...props} className={styles.meetupButton}>
      {butText}
      <Icon icon={faCircleChevronRight} size={20} />
    </button>
  );
};

export default Meetups;
