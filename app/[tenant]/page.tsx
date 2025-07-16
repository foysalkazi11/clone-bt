"use client";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import RecentSpaces from "@atomic/organism/Cards/RecentSpace/Community.component";

// core styles shared by all of react-notion-x (required)
import "react-notion-x/src/styles.css";

// used for code syntax highlighting (optional)
import "prismjs/themes/prism-tomorrow.css";

// used for rendering equations (optional)
import "katex/dist/katex.min.css";

import {
  faMoonStars,
  faSearch,
  faSliders,
  faSunBright,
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
import { RoleAccessEnum, SpaceFragment } from "@type/graphql";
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
import { useTheme } from "context/Theme.context";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Button from "@atomic/ui/button/default/Button.component";
import { GET_A_MEET_INFO_BY_CODE } from "@graphql/meetup.graphql";
import { useParams, useRouter } from "next/navigation";
import notification from "library/notification";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import pushNotification from "utils/ui/pushNotification";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { GET_ALL_FAVOURITES } from "@graphql/component/Favourite.graphql";
import { useMeetupService } from "@av-meetup-react/contexts";
import { GET_LATEST_BLOG, GET_POPULAR_BLOGS } from "@graphql/blog.graphql";
import RecentPost from "@atomic/organism/Cards/recentPost/RecentPost.component";
import { useUserRoleAccess } from "context/UserRoleAccess.context";

const menu = [
  { menu: "Recent Spaces", disable: false },
  { menu: "Favorite Spaces", disable: false },
];
// Add type for menu tabs
type RecentTab = "Recent Spaces" | "Favorite Spaces";
const menuFeatured = [
  { menu: "Recent Post", disable: false },
  { menu: "Popular Post", disable: false },
];
// Add type for menu tabs
type FeaturedTab = "Recent Post" | "Popular Post";

const Space = ({ params }: PageProps) => {
  const { id: user, existInTenant } = useUser();
  const { theme, toggleTheme } = useTheme();
  const [tabValue, setTabValue] = useState<RecentTab>("Recent Spaces");
  const [tabValueFeatured, setTabValueFeatured] =
    useState<FeaturedTab>("Recent Post");
  const navigate = useNavigation();

  const { data: latest, loading: latestPostLoading } = useQuery(
    GET_LATEST_BLOG,
    {
      variables: {
        input: {
          limit: 8,
        },
      },
    },
  );
  const { data: popular, loading: popularPostLoading } = useQuery(
    GET_POPULAR_BLOGS,
    {
      variables: {
        input: {
          limit: 8,
        },
      },
    },
  );

  // const { data: globalSpaces, loading: globalSpacesLoading } = useQuery(
  //   GET_GLOBAL_SPACES,
  //   {
  //     skip: existInTenant,
  //     variables: { input: { page: 1, limit: 8 } },
  //   },
  // );
  // const { data: userSpaces, loading: userSpacesLoading } = useQuery(
  //   GET_ALL_SPACES,
  //   {
  //     skip: !existInTenant,
  //     variables: { input: { page: 1, limit: 8, isFeatured: true } },
  //   },
  // );
  const { data: userRecentSpaces, loading: recentSpacesLoading } = useQuery(
    GET_ALL_RECENT_SPACES,
    {
      skip: !existInTenant,
      variables: { input: { page: 1, limit: 8 } },
    },
  );
  const { data: favoriteSpaces, loading: favoriteSpacesLoading } = useQuery(
    GET_ALL_FAVOURITES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "cache-and-network",
    },
  );

  // useEffect(() => {
  //   document.documentElement.style.setProperty("--primary", primaryColor);
  //   document.documentElement.style.setProperty(
  //     "--secondary",
  //     secondaryColor,
  //   );
  // }, [primaryColor, secondaryColor]);

  return (
    <Fragment>
      <HideOnDesktop style={{ padding: "5.0000rem 1.2500rem 0 1.2500rem" }}>
        <LinkButtons />
      </HideOnDesktop>
      <Hero />
      <div className={styles.wrapper}>
        <div className={styles.wrapper__data}>
          <div className={styles.menu}>
            <div className={styles.menu__filter}>
              <button className={styles.menu__button}>
                <Icon icon={faSliders} size={16} className="mr-2" /> Filter
              </button>
              <button className={styles.menu__search}>
                <Icon icon={faSearch} size={16} />
              </button>
              <div className={styles.menu__Theme}>
                <input
                  type="checkbox"
                  className={styles.customCheckbox}
                  id="customCheckbox"
                  checked={theme == "dark"}
                  onChange={toggleTheme}
                />
                <label htmlFor="customCheckbox" className={styles.customLabel}>
                  <Icon icon={faSunBright} className={styles.customIconSun} />
                  <Icon icon={faMoonStars} className={styles.customIconMoon} />
                  <span className={styles.customBall}></span>
                </label>
              </div>
            </div>
            <HideOnMobile>
              <LinkButtons />
            </HideOnMobile>
          </div>
          <div className={styles.discovery}>
            {recentSpacesLoading ? (
              <div className={styles.spinnerContainer}>
                <Spinner variant="primary" />
              </div>
            ) : (
              <TabMenu
                menus={menu}
                value={tabValue}
                setTabValue={setTabValue}
                variant="outlined"
                size="large"
                containerStyle={{ margin: "none" }}
                childrenContainerStyle={{ marginTop: "0" }}
                //fluid={true}
              >
                <TabContent id="Recent Spaces" value={tabValue}>
                  <div className={styles.headline}>
                    {/* <h3>Recent Spaces</h3> */}
                    <div className={styles.headlineBottomBorder}> </div>
                    <Link
                      className={styles.headline__link}
                      href={`${params.tenant}/viewall/recent?spaceCardType=recent`}
                    >
                      View All
                    </Link>
                  </div>

                  <CarouselContainer>
                    {userRecentSpaces?.getAllRecentEntities.spaces?.map(
                      (entity) => (
                        <CarouselItem key={entity._id}>
                          <div className={styles.discovery__card}>
                            <RecentSpaces entity={entity} />
                          </div>
                        </CarouselItem>
                      ),
                    )}
                  </CarouselContainer>
                </TabContent>
                <TabContent id="Favorite Spaces" value={tabValue}>
                  <div className={styles.headline}>
                    {/* <h3>Recent Spaces</h3> */}
                    <div className={styles.headlineBottomBorder}> </div>
                    <Link
                      className={styles.headline__link}
                      href={`${params.tenant}/viewall/favorite?spaceCardType=recent`}
                    >
                      View All
                    </Link>
                  </div>

                  <CarouselContainer>
                    {favoriteSpaces?.getAllFavoriteEntities?.entities?.map(
                      (entity) => (
                        <CarouselItem key={entity._id}>
                          <div className={styles.discovery__card}>
                            <RecentSpaces entity={entity} />
                          </div>
                        </CarouselItem>
                      ),
                    )}
                  </CarouselContainer>
                </TabContent>
              </TabMenu>
            )}
            {/* Conditionally render Featured Communities only if data is available */}
            {latestPostLoading || popularPostLoading ? (
              <div
                className={styles.spinnerContainer}
                style={{ marginTop: "12.5000rem" }}
              >
                <Spinner variant="primary" />
              </div>
            ) : (
              <TabMenu
                menus={menuFeatured}
                value={tabValueFeatured}
                setTabValue={setTabValueFeatured}
                variant="outlined"
                size="large"
                containerStyle={{ margin: "none" }}
                childrenContainerStyle={{ marginTop: "0" }}
                //fluid={true}
              >
                <TabContent id="Recent Post" value={tabValueFeatured}>
                  <div className={styles.headline}>
                    {/* <h3>Recent Spaces</h3> */}
                    <div className={styles.headlineBottomBorder}> </div>
                    <Link
                      className={styles.headline__link}
                      // href={`${params.tenant}/viewall/${existInTenant ? "featured" : "global"}?spaceCardType=user`}
                      href={`#`}
                    >
                      View All
                    </Link>
                  </div>

                  <CarouselContainer>
                    {latest?.getAllRecentBlogs.blogs.map((blog) => (
                      <CarouselItem key={blog._id}>
                        <div className={styles.discovery__card}>
                          <RecentPost
                            key={blog._id}
                            {...blog}
                            href={navigate.toSpace({
                              page: routes.library.blogs,
                              space: blog.spaceId?.slug,
                              extension: [blog._id],
                            })}
                          />
                        </div>
                      </CarouselItem>
                    ))}
                    {/* <Spaces
                          loading={userSpacesLoading || globalSpacesLoading}
                          spaces={
                            existInTenant
                              ? (userSpaces?.getAllSpaces.spaces ?? [])
                              : (globalSpaces?.getAllSpacesGlobal.spaces ?? [])
                          }
                        /> */}
                  </CarouselContainer>
                </TabContent>
                <TabContent id="Popular Post" value={tabValueFeatured}>
                  <div className={styles.headline}>
                    {/* <h3>Recent Spaces</h3> */}
                    <div className={styles.headlineBottomBorder}> </div>
                    <Link
                      className={styles.headline__link}
                      // href={`${params.tenant}/viewall/${existInTenant ? "featured" : "global"}?spaceCardType=user`}
                      href={`#`}
                    >
                      View All
                    </Link>
                  </div>

                  <CarouselContainer>
                    {popular?.getAllPopularBlogs.blogs.map((blog) => (
                      <CarouselItem key={blog._id}>
                        <div className={styles.discovery__card}>
                          <RecentPost
                            key={blog._id}
                            {...blog}
                            href={navigate.toSpace({
                              page: routes.library.blogs,
                              space: blog.spaceId?.slug,
                              extension: [blog._id],
                            })}
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContainer>
                </TabContent>
              </TabMenu>
            )}
            {/* <div>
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
                      ? (userSpaces?.getAllSpaces.spaces ?? [])
                      : (globalSpaces?.getAllSpacesGlobal.spaces ?? [])
                  }
                />
              </CarouselContainer>
            </div> */}

            {/* <div>
              <div className={styles.headline}>
                <h3>Upcoming Events</h3>
                <button className={styles.headline__link}>View All</button>
              </div>
              <div className={styles.headlineBottomBorder}> </div>

              <CarouselContainer>
                {events?.getAllSpaceEventSuggestions?.map((event) => (
                  <div key={event._id} className={styles.discovery__card}>
                    <EventCard {...event} />
                  </div>
                ))}
              </CarouselContainer>
            </div> */}
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Space;

const LinkButtons = () => {
  const { existInTenant } = useUser();
  const router = useRouter();
  const meetupService = useMeetupService();
  const navigation = useNavigation();
  const isMd = useMediaQuery("md");
  const [showBtn, setShowBtn] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const params = useParams();
  const { currentSpaceAccess } = useUserRoleAccess();
  // const { data: mySpaceCount } = useQuery(GET_MY_SPACE_COUNT, {
  //   skip: !existInTenant,
  // });
  const [meetCode, setMeetCode] = React.useState("");
  // const [getAMeetInfoByCode, { loading }] = useLazyQuery(
  //   GET_A_MEET_INFO_BY_CODE,
  // );

  const handleVerifyCodeAndRedirect = async () => {
    if (!meetCode) {
      notification("error", "Please enter meetup code");
      return;
    }
    setLoading(true);
    try {
      // const { data } = await getAMeetInfoByCode({
      //   variables: { code: meetCode },
      // });
      const meetup = await meetupService?.getMeetupByPasscode(meetCode);

      if (meetup) {
        router.push(
          navigation.toSpace({
            page: routes.library.meetups,
            keepContext: true,
            space: meetup?.spaceId || (params?.space as string),
            //@ts-ignore
            extension: ["mirror", meetup?.id || meetup?._id],
          }),
        );
      } else {
        notification("error", "Not meetup found!!!");
      }
      // console.log({ data });
      // if (data?.getAMeetInfoByCode.url) {
      //   router.push(data?.getAMeetInfoByCode.url);
      // }
      setLoading(false);
      setMeetCode("");
    } catch (error: any) {
      console.log(error);
      notification("error", error?.message || "Not meetup found!!!");
      setLoading(false);
    }
  };

  const btnStyle: React.CSSProperties = {
    borderRight: "none",
    borderTopRightRadius: "0px",
    borderBottomRightRadius: "0px",
  };

  if (!existInTenant) {
    return (
      <div className={styles.mobileActionButtonContainer}>
        <div className="flex items-center">
          <Textfield
            placeholder="Enter meetup code"
            style={{
              width: "11.2500rem",
              maxWidth: "11.2500rem",
              ...(showBtn || meetCode ? btnStyle : {}),
            }}
            onFocus={() => setShowBtn(true)}
            onBlur={() => setShowBtn(false)}
            value={meetCode}
            onChange={(e) => setMeetCode(e.target.value)}
          />
          {(showBtn || meetCode) && (
            <Button
              type="button"
              align="center"
              variant="contained"
              color="primary"
              style={{
                width: "46px",
                height: "46px",
                borderTopLeftRadius: "0px",
                borderBottomLeftRadius: "0px",
              }}
              // width={42}
              // height={42}
              onClick={handleVerifyCodeAndRedirect}
              // className={styles.suggestionInputContainer__submitBtn}
              disabled={loading}
            >
              <span>{loading ? <Spinner variant="white" /> : "Go"}</span>
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.mobileActionButtonContainer}>
      <div className="flex items-center">
        <Textfield
          placeholder="Enter meetup code"
          style={{
            width: "11.2500rem",
            maxWidth: "11.2500rem",
            ...(showBtn || meetCode ? btnStyle : {}),
          }}
          onFocus={() => setShowBtn(true)}
          onBlur={() => setShowBtn(false)}
          value={meetCode}
          onChange={(e) => setMeetCode(e.target.value)}
        />
        {(showBtn || meetCode) && (
          <Button
            type="button"
            align="center"
            variant="contained"
            color="primary"
            style={{
              width: "46px",
              height: "46px",
              borderTopLeftRadius: "0px",
              borderBottomLeftRadius: "0px",
            }}
            // width={42}
            // height={42}
            onClick={handleVerifyCodeAndRedirect}
            // className={styles.suggestionInputContainer__submitBtn}
            disabled={loading}
          >
            <span>{loading ? <Spinner variant="white" /> : "Go"}</span>
          </Button>
        )}
      </div>
      {currentSpaceAccess?.spaceHub !== RoleAccessEnum.Na && (
        <LinkBtn
          href={navigation.toTenant(routes.hub)}
          btnText="Spaces Hub"
          icon={<Icon className="mr-2" icon={faBtHub} size={20} />}
          // counter={mySpaceCount?.getMySpacesCount}
          isMobile={isMd}
        />
      )}

      {/* <LinkBtn
        counter={mySpaceCount?.getMySpacesCount}
        btnText="My Meetups"
        icon={<Icon icon={faCameraWeb} size={18} className="mr-2" />}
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
  prefetch?: boolean;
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
    prefetch={process.env.NEXT_PREFETCH === "true"}
  >
    {counter ? <span>{counter}</span> : null}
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
  loading?: boolean;
}) =>
  spaces?.map((space, index) => (
    <CarouselItem key={space._id || index}>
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
