"use client";

import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import {
  IconDefinition,
  faFlagPennant,
  faMoon,
  faSearch,
  faSliders,
  faSun,
  faUser,
} from "@fortawesome/pro-regular-svg-icons";
import {
  GET_ALL_RECENT_SPACES,
  GET_ALL_SPACES,
  GET_GLOBAL_SPACES,
  GET_MY_SPACE_COUNT,
} from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React, { Fragment, useEffect, useState } from "react";
import routes from "routes";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { SpaceFragment } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import {
  HideOnDesktop,
  HideOnMobile,
} from "@atomic/atoms/Responsive/Responsive.component";
import {
  CarouselContainer,
  CarouselItem,
} from "@atomic/molecules/carousel/Carousel.component";

import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Hero from "@atomic/organism/Hero/Hero.component";
import Header from "@atomic/organism/Header/space/Header.component";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
interface SpaceProps {
  params: {
    tenant: string;
  };
}
const Space = ({ params }: PageProps) => {
  const { id: user, existInTenant } = useUser();
  const { name, banner, primaryColor, secondaryColor } = useTenant();
  const { data: globalSpaces, loading: globalSpacesLoading } = useQuery(
    GET_GLOBAL_SPACES,
    {
      skip: existInTenant,
      variables: { input: { page: 1, limit: 8 } },
    },
  );
  const { data: userSpaces, loading: userSpacesLoading } = useQuery(
    GET_ALL_SPACES,
    {
      skip: !existInTenant,
      variables: { input: { page: 1, limit: 8 } },
    },
  );
  const { data: userRecentSpaces, loading: recentSpacesLoading } = useQuery(
    GET_ALL_RECENT_SPACES,
    {
      skip: !existInTenant,
      variables: { input: { page: 1, limit: 8 } },
    },
  );

  useEffect(() => {
    document.documentElement.style.setProperty("--primary-color", primaryColor);
    document.documentElement.style.setProperty("--secondary-color", secondaryColor);
  }, [primaryColor, secondaryColor]);
  // useEffect(() => {
  //   setTimeout(() => {
  //     if (localStorage.getItem('theme')) {
  //       const getTheme = localStorage.getItem('theme');
  //       if (getTheme) {
  //         document.documentElement.setAttribute('data-theme', getTheme);
  //         document.body.classList.add(`${getTheme}-theme`);
  //       }
  //     } else {
  //       document.documentElement.setAttribute('data-theme', 'dark');
  //       document.body.classList.add(`dark-theme`);
  //     }
  //   }, 1000);
  // }, []);

  // const removeOldClass = async () => {
  //   let initialTheme: any;
  //   if (typeof window !== 'undefined') {
  //     if (localStorage.getItem('theme')) {
  //       initialTheme = await localStorage.getItem('theme');
  //       document.body.classList.remove(`${initialTheme}-theme`);
  //     }
  //   }
  // };
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useEffect(() => {
    // Initialize the theme based on the current class
    setIsDarkTheme(document.documentElement.classList.contains('dark'));
  }, []);
  const toggleTheme = async () => {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      setIsDarkTheme(false);
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      setIsDarkTheme(true);
    }

  };

  return (
    <Fragment>
      <HideOnDesktop style={{ padding: "8rem 2rem 0 2rem" }}>
        <LinkButtons />
      </HideOnDesktop>
      <Hero />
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

              {/* <button className={styles.menu__search} onClick={() => toggleTheme()}>
                <Icon icon={isDarkTheme ? faMoon : faSun} size={16} />
              </button> */}
              {/* <div className={styles.menu__Theme}>
                <div className={styles.toggleButtonWrapper}>
                  <Togglebutton
                    label="Profile View"
                    checked={isDarkTheme}
                    onChange={() => toggleTheme()}
                  />
                  <Icon icon={isDarkTheme ? faMoon : faSun} size={20} />
                </div>
              </div> */}

              <div className={styles.menu__Theme}>
                <input
                  type="checkbox"
                  className={styles.customCheckbox}
                  id="customCheckbox"
                  checked={!isDarkTheme}
                  onChange={() => toggleTheme()}
                />
                <label htmlFor="customCheckbox" className={styles.customLabel}>

                  {/* Sun icon */}
                  <FontAwesomeIcon
                    icon={faSun}
                    className={styles.customIconSun}
                  />

                  {/* Moon icon */}
                  <FontAwesomeIcon
                    icon={faMoon}
                    className={styles.customIconMoon}
                  />
                  {/* The ball that moves */}
                  <span className={styles.customBall}></span>
                </label>
              </div>
            </div>

            <HideOnMobile>
              <LinkButtons />
            </HideOnMobile>
          </div>
          <div className={styles.discovery}>
            {user && userRecentSpaces?.getAllRecentSpaces.spaces?.length ? (
              <div>
                <div className={styles.headline}>
                  <h3>Recent Spaces</h3>
                  <Link
                    className={styles.headline__link}
                    href={`${params.tenant}/viewall/recent?spaceCardType=recent`}
                  >
                    View All
                  </Link>
                </div>
                <div className={styles.headlineBottomBorder}> </div>
                <CarouselContainer>
                  <Spaces
                    loading={recentSpacesLoading}
                    spaces={userRecentSpaces?.getAllRecentSpaces.spaces ?? []}
                    spaceCardType="recent"
                  />
                </CarouselContainer>
              </div>
            ) : null}
            <div>
              <div className={styles.headline}>
                <h3>Featured Communities</h3>
                <Link
                  className={styles.headline__link}
                  href={`${params.tenant}/viewall/${existInTenant ? "featured" : "global"}?spaceCardType=user`}
                >
                  View All
                </Link>
              </div>
              <div className={styles.headlineBottomBorder}> </div>

              <CarouselContainer>
                <Spaces
                  loading={userSpacesLoading || globalSpacesLoading}
                  spaces={
                    existInTenant
                      ? userSpaces?.getAllSpaces.spaces ?? []
                      : globalSpaces?.getAllSpacesGlobal.spaces ?? []
                  }
                />
              </CarouselContainer>
            </div>

            <div>
              <div className={styles.headline}>
                <h3>Upcoming Events</h3>
                <button className={styles.headline__link}>View All</button>
              </div>
              <div className={styles.headlineBottomBorder}> </div>

              {/* <CarouselContainer>
                {events?.getAllSpaceEventSuggestions?.map((event) => (
                  <div key={event._id} className={styles.discovery__card}>
                    <EventCard {...event} />
                  </div>
                ))}
              </CarouselContainer> */}
            </div>
          </div>
        </div>
      </div>
    </Fragment >
  );
};

export default Space;

const LinkButtons = () => {
  const { existInTenant } = useUser();

  const { data: mySpaceCount } = useQuery(GET_MY_SPACE_COUNT, {
    skip: !existInTenant,
  });
  const navigation = useNavigation();
  const isMd = useMediaQuery("md");

  if (!existInTenant) {
    return null;
  }

  return (
    <div className={styles.mobileActionButtonContainer}>
      <LinkBtn
        href={navigation.toTenant(routes.hub)}
        btnText="Spaces Hub"
        icon={<Icon className="mr-10" icon={faBtHub} size={20} />}
        // counter={mySpaceCount?.getMySpacesCount}
        isMobile={isMd}
      />
      {/* <LinkBtn
        counter={mySpaceCount?.getMySpacesCount}
        btnText="My Meetups"
        icon={<Icon icon={faCameraWeb} size={18} className="mr-10" />}
        isMobile={isMd}
      /> */}
    </div>
  );
};

type LinkButProps = {
  href?: string;
  btnText?: string;
  icon?: React.ReactNode;
  counter?: number | string;
  isMobile?: boolean;
};

const LinkBtn = ({
  href = "#",
  counter = "",
  btnText = "Btn",
  // icon = faFlagPennant,
  icon = "",
  isMobile = false,
}: LinkButProps) => (
  <Link
    href={href}
    className={`${styles.menu__mybutton} ${isMobile ? styles.menu__mybutton__mobile : ""}`}
  >
    {counter ? <span>{counter}</span> : null}
    {icon}

    {btnText}
  </Link>
);

const Spaces = ({
  spaces,
  spaceCardType = "user",
  loading = false,
}: {
  spaces: SpaceFragment[];
  spaceCardType?: "recent" | "user" | "global";
  loading?: boolean;
}) =>
  spaces?.map((space, index) => (
    <SpaceCardWrapper key={space._id || index}>
      <CommunityCard space={space} spaceCardType={spaceCardType} />
    </SpaceCardWrapper>
  ));

const SpaceCardWrapper = ({ children }: { children: React.ReactNode }) => (
  <CarouselItem>
    <div className={styles.discovery__card}>{children}</div>
  </CarouselItem>
);

Space.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};
