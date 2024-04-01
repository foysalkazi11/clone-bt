"use client";

import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import { faFlagPennant, faSearch, faSliders, faUser } from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_SPACES, GET_GLOBAL_SPACES, GET_MY_SPACE_COUNT } from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React, { Fragment } from "react";
import routes from "routes";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { SpaceFragment } from "@type/graphql";
import Header from "@atomic/organism/Header/Header.component";
import useNavigation from "hooks/useNavigation";
import useActivitiyStatus from "hooks/api/useActivitiyStatus";

interface SpaceProps {
  params: {
    tenant: string;
  };
}
const Space = ({ params }: SpaceProps) => {
  const { existInTenant } = useUser();
  const { name, banner } = useTenant();
  const navigation = useNavigation();

  const { data: globalSpaces } = useQuery(GET_GLOBAL_SPACES, {
    skip: existInTenant,
  });
  const { data: userSpaces } = useQuery(GET_ALL_SPACES, {
    skip: !existInTenant,
  });
  const { data: mySpaceCount } = useQuery(GET_MY_SPACE_COUNT, {
    skip: !existInTenant,
  });
  return (
    <Fragment>
      <Header tenant={params.tenant} />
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
              <Link href={navigation.toTenant(routes.hub)} className={styles.menu__mybutton}>
                <span>{mySpaceCount?.getMySpacesCount}</span>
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

const Spaces = ({ spaces }: { spaces: SpaceFragment[] }) =>
  spaces?.map((space) => (
    <div key={space._id} className="col-3">
      <CommunityCard space={space} />
    </div>
  ));

Space.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};
