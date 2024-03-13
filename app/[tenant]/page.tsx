"use client";

import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import { faFlagPennant, faSearch, faSliders, faUser } from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_SPACES, GET_GLOBAL_SPACES } from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React, { Fragment } from "react";
import routes from "routes";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { useUser } from "context/Auth.context";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useTenant } from "context/Tenant.context";
import { GlobalSpacesQuery } from "@type/graphql";

type TSpace = GlobalSpacesQuery["getAllSpacesGlobal"][number];
interface SpaceProps {
  params: {
    tenant: string;
  };
}
const Space = ({ params }: SpaceProps) => {
  const { image, existInTenant } = useUser();
  const { name, logo, banner } = useTenant();

  const { data: globalSpaces } = useQuery(GET_GLOBAL_SPACES, {
    skip: existInTenant,
  });
  const { data: userSpaces } = useQuery(GET_ALL_SPACES, {
    skip: !existInTenant,
  });
  return (
    <Fragment>
      <header className={styles.header}>
        <img className={styles.header__logo} src={logo} alt="Header" />
        <nav className={styles.header__navigation}>
          <div className={styles.header__social}>
            <IconButton variant="white" size={30}>
              <img src="/social/facebook.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/instagram.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/pinterest.svg" alt="Icons" height="20px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/youtube.svg" alt="Icons" height="15px" />
            </IconButton>
            <IconButton variant="white" size={30}>
              <img src="/social/twitter.svg" alt="Icons" height="20px" />
            </IconButton>
          </div>
          {existInTenant ? (
            <Link href={`/${params.tenant}/${routes.userProfile}`}>
              <Avatar size="3.5rem" src={image} />
            </Link>
          ) : (
            <div className={styles.auth}>
              <Link className={styles.auth__login} href={`/${params.tenant}/login`}>
                Log in
              </Link>
              <Link className={styles.auth__signup} href={`/${params.tenant}/signup`}>
                Sign Up
              </Link>
            </div>
          )}
        </nav>
      </header>
      <div className={styles.hero} style={{ backgroundImage: `url(${banner})` }}>
        <div className={styles.hero__box}>
          <h2>{name} Spaces</h2>
          <p>Where you learn to blend life into your lifestyle</p>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.wrapper__data}>
          <div className={styles.menu}>
            <div className={styles.menu__filter}>
              <button className={styles.menu__button}>
                <Icon icon={faSliders} size={16} className="mr-10" /> Filter
              </button>
              <button className={styles.menu__search}>
                <Icon icon={faSearch} size={16} />
              </button>
            </div>
            {existInTenant && (
              <Link href={`${params.tenant}/home/${routes.library.meetups}`} className={styles.menu__mybutton}>
                <span>9</span>
                <Icon icon={faFlagPennant} size={16} className="mr-10" /> My Spaces
              </Link>
            )}
          </div>
          <div className={styles.discovery}>
            <div>
              <h3 className={styles.headline}>Featured Communities</h3>
              <div className="row">
                <Spaces
                  spaces={existInTenant ? userSpaces?.getAllSpaces ?? [] : globalSpaces?.getAllSpacesGlobal ?? []}
                />
              </div>
            </div>
            <div className="mt-30 mb-30">
              <h3 className={styles.headline}>Upcoming Events</h3>
              <div className="row">
                {/* {events?.getAllSpaceEventSuggestions?.map((event) => (
                  <div key={event._id} className="col-3">
                    <EventCard {...event} />
                  </div>
                ))} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Space;

const Spaces = ({ spaces }: { spaces: TSpace[] }) =>
  spaces?.map((space) => {
    const { _id, name, slug, members } = space;
    return (
      <div key={_id} className="col-3">
        <CommunityCard id={slug} name={name} members={members.length} />
      </div>
    );
  });

Space.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};
