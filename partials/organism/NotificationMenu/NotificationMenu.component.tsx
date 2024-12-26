import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faLocationDot,
  faStar,
  faClock,
  faBell,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./NotificationMenu.module.scss";
import { useQuery } from "@apollo/client";
import { GET_ALL_RECENT_SPACES } from "@graphql/space.graphql";
import { SPACE_ICON } from "data/spaces";
import { faDoorOpen } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import { useTenant } from "context/Tenant.context";
import routes from "routes";
import { GET_ALL_FAVOURITES } from "@graphql/component/Favourite.graphql";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { EntityEnum } from "@type/graphql";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faBriefcase,
  faCircleExclamation,
  faEllipsisV,
  faPlayCircle,
} from "@fortawesome/pro-regular-svg-icons";
import Alert from "./partials/Alert";
import Notification from "./partials/Meetup";

const NotificationMenu = () => {
  const [opened, setOpened] = useState(false);
  return (
    <Tippy
      content={opened ? <Drawer /> : <></>}
      trigger="click"
      inlinePositioning
      maxWidth={450}
      interactive
      onShown={() => setOpened(true)}
      onHide={() => setOpened(false)}
    >
      <IconButton
        icon={faBell}
        variant="outline"
        className="mr-20"
        active={opened}
      />
    </Tippy>
  );
};

export default NotificationMenu;

const Drawer = () => {
  const { slug: tenant } = useTenant();
  const { data: recent, loading: recentsLoading } = useQuery(
    GET_ALL_RECENT_SPACES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "network-only",
    },
  );
  const { data: favourites, loading: favouritesLoading } = useQuery(
    GET_ALL_FAVOURITES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "network-only",
    },
  );
  const loading = recentsLoading || favouritesLoading;
  return (
    <section className={styles.drawer}>
      <header className={styles.drawer__header}>
        <h2>
          <Icon icon={faBell} size={21} className="mr-10" />
          Notifications
          <span>12 New</span>
        </h2>
        <div className={styles.drawer__action}>
          <select>
            <option value="all">All</option>
            <option selected value="all">
              Important
            </option>
            <option value="all">Unread</option>
            <option value="all">Read</option>
          </select>
          <Menu
            items={[
              { title: "Clear All" },
              { title: "Mark All Read" },
              { title: "Settings" },
            ]}
          >
            <IconButton icon={faEllipsisV} />
          </Menu>
        </div>
      </header>
      <h3 className={styles.notifications__title}>Today</h3>
      <ul className={styles.notifications__list}>
        <Notification
          alertType="error"
          icon={faCircleExclamation}
          title="Security Alert"
          message="New login detected from an unknown device"
        />
        <Notification
          icon={faPlayCircle}
          title="Morning Standup"
          message="Daily Blending101 Team Meeting.Blending Space, 7:00 AM"
          action={
            <Link href="#" className={styles.button}>
              Join Now
            </Link>
          }
        />
        <Notification
          icon={faBriefcase}
          title="Invitation to Join"
          message="Blending for weight loss support group virtual collaboration space."
          action={
            <div className={styles.options}>
              <button>Accept</button>
              <button>Decline</button>
            </div>
          }
        />
        <Notification
          icon={faDoorOpen}
          title="Request Declined"
          message="Request to join elite blending academy room has been declined."
        />
        <Notification
          icon={faDoorOpen}
          title="Quarter 1 Planning Meeting"
          message="First quarter planning and budget for project reconciliation."
          action={
            <div className={styles.options}>
              <button>Yes</button>
              <button>Maybe</button>
              <button>No</button>
            </div>
          }
        />
      </ul>
    </section>
  );
};

const Skeletons = () => {
  return [1, 2, 3, 4].map((num) => (
    <div key={num} className={styles.skeleton}>
      <Skeleton width={25} height={25} className={styles.skeleton__icon} />
      <div className={styles.skeleton__content}>
        <Skeleton height={25} width={"100%"} />
      </div>
    </div>
  ));
};
