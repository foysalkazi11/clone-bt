"use client";
import { HideOnDesktop, HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import Header from "@atomic/organism/Header/Header.component";
import Link from "next/link";
import React, { useMemo } from "react";
import styles from "../../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { faCameraWeb } from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import { GET_ALL_RECENT_SPACES, GET_ALL_SPACES, GET_GLOBAL_SPACES, GET_MY_SPACE_COUNT } from "@graphql/space.graphql";
import { SpaceFragment } from "@type/graphql";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import { faFlagPennant, faSearch, faSliders } from "@fortawesome/pro-regular-svg-icons";

const ViewAll = ({ params, searchParams }: PageProps) => {
  const { existInTenant, id: user } = useUser();
  const { name, banner } = useTenant();
  const navigation = useNavigation();
  const spaceId = params?.spaceId;

  const { data: userRecentSpaces } = useQuery(GET_ALL_RECENT_SPACES, {
    // skip: !existInTenant,
    variables: { input: { page: 1, limit: 8 } },
  });

  const { data: globalSpaces } = useQuery(GET_GLOBAL_SPACES, {
    skip: existInTenant,
  });

  const { data: userSpaces } = useQuery(GET_ALL_SPACES, {
    skip: !existInTenant,
    variables: { input: { page: 1, limit: 8 } },
  });

  const { data: mySpaceCount } = useQuery(GET_MY_SPACE_COUNT, {
    skip: !existInTenant,
  });

  const viewAllDataObj = {
    recent: {
      method: "",
      data: userRecentSpaces?.getAllRecentSpaces.spaces ?? [],
    },
    featured: {
      method: "",
      data: userSpaces?.getAllSpaces.spaces ?? [],
    },
    global: {
      method: "",
      data: globalSpaces?.getAllSpacesGlobal ?? [],
    },
  };

  const viewAllData = useMemo(() => {
    //@ts-ignore
    return viewAllDataObj[spaceId].data || [];

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewAllDataObj]);

  return (
    <div>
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
      {/* banner */}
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
          <div className={`${styles.discovery} ${styles.discovery__viewAllPageContainer}`}>
            <div>
              <div className={styles.headline}>
                <h3>{`${spaceId}`.slice(0, 1).toUpperCase() + `${spaceId}`.slice(1)} Spaces</h3>
              </div>
              <div className={styles.headlineBottomBorder}> </div>
              <div className={styles.discovery__viewAllCardContainer}>
                <Spaces spaces={viewAllData || []} spaceCardType={searchParams?.spaceCardType || "recent"} />
              </div>
            </div>
          </div>
        </div>
      </div>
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
    <div key={space?._id} className={styles.discovery__card} style={{ paddingRight: 0 }}>
      <CommunityCard space={space} spaceCardType={spaceCardType} />
    </div>
  ));

ViewAll.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};

export default ViewAll;
