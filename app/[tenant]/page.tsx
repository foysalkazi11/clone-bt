"use client";

import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import { IconDefinition, faFlagPennant, faSearch, faSliders, faUser } from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_RECENT_SPACES, GET_ALL_SPACES, GET_GLOBAL_SPACES, GET_MY_SPACE_COUNT } from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React, { Fragment } from "react";
import routes from "routes";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { SpaceFragment } from "@type/graphql";
import Header from "@atomic/organism/Header/Header.component";
import useNavigation from "hooks/useNavigation";
import { HideOnDesktop, HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import { faCameraWeb } from "@fortawesome/pro-light-svg-icons";
import { CarouselContainer, CarouselItem } from "@atomic/molecules/carousel/Carousel.component";
import { TEST_PERFORMANCE } from "@graphql/saved.graphql";
import { GET_USER } from "@graphql/user.graphql";
import { fetchAuthSession } from "aws-amplify/auth";

interface SpaceProps {
  params: {
    tenant: string;
  };
}
const Space = ({ params }: PageProps) => {
  const { existInTenant, id: user } = useUser();
  const { name, banner } = useTenant();
  const navigation = useNavigation();

  const { data: globalSpaces } = useQuery(GET_GLOBAL_SPACES, {
    skip: existInTenant,
    variables: { input: { page: 1, limit: 8 } },
  });
  const { data: userSpaces } = useQuery(GET_ALL_SPACES, {
    skip: !existInTenant,
    variables: { input: { page: 1, limit: 8 } },
  });
  const { data: userRecentSpaces } = useQuery(GET_ALL_RECENT_SPACES, {
    skip: !existInTenant,
    variables: { input: { page: 1, limit: 8 } },
  });
  const { data: mySpaceCount } = useQuery(GET_MY_SPACE_COUNT, {
    skip: !existInTenant,
  });

  const { data } = useQuery(GET_USER);
  const metho = async () => {
    const session = await fetchAuthSession();
    console.log("1", session);
    // testPerformance();
  };
  return (
    <Fragment>
      <Header tenant={params.tenant} />
      <HideOnDesktop>
        {existInTenant && (
          <div className={styles.mobileActionButtonContainer}>
            <LinkBtn
              href={navigation.toTenant(routes.hub)}
              btnText="Spaces Hub"
              icon={<Icon className="mr-10">{"Hub"}</Icon>}
              // counter={mySpaceCount?.getMySpacesCount}
              isMobile
            />
            <LinkBtn btnText="My Meetups" icon={<Icon icon={faCameraWeb} size={16} className="mr-10" />} isMobile />
          </div>
        )}
      </HideOnDesktop>

      <div className={styles.hero} style={{ backgroundImage: `url(${banner})` }}>
        <div className={styles.hero__box}>
          <h2>
            {name} Spaces <button onClick={metho}>Hello</button>
          </h2>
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
            <HideOnMobile>
              {existInTenant && (
                <LinkBtn
                  href={navigation.toTenant(routes.hub)}
                  btnText="My Spaces"
                  icon={<Icon icon={faFlagPennant} size={16} className="mr-10" />}
                  counter={mySpaceCount?.getMySpacesCount}
                />
              )}
            </HideOnMobile>
          </div>
          <div className={styles.discovery}>
            {user && userRecentSpaces?.getAllRecentSpaces.total && (
              <div>
                <div className={styles.headline}>
                  <h3>Recent Spaces</h3>
                  <Link className={styles.headline__link} href={`${params.tenant}/viewall/recent?spaceCardType=recent`}>
                    View All
                  </Link>
                </div>
                <div className={styles.headlineBottomBorder}> </div>

                <CarouselContainer>
                  <Spaces spaces={userRecentSpaces?.getAllRecentSpaces.spaces ?? []} spaceCardType="recent" />
                </CarouselContainer>
              </div>
            )}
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
    </Fragment>
  );
};

export default Space;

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
  <Link href={href} className={`${styles.menu__mybutton} ${isMobile ? styles.menu__mybutton__mobile : ""}`}>
    {counter && <span>{counter}</span>}
    {icon}

    {btnText}
  </Link>
);

const Spaces = ({
  spaces,
  spaceCardType = "user",
}: {
  spaces: SpaceFragment[];
  spaceCardType?: "recent" | "user" | "global";
}) =>
  spaces?.map((space) => (
    <CarouselItem key={space._id}>
      <div className={styles.discovery__card}>
        <CommunityCard space={space} spaceCardType={spaceCardType} />
      </div>
    </CarouselItem>
  ));

Space.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};
