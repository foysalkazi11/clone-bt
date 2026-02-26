"use client";
import {
  HideOnDesktop,
  HideOnMobile,
} from "@atomic/atoms/Responsive/Responsive.component";
import Header from "@atomic/organism/Header/Header.component";
import Link from "next/link";
import React, {
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "../../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { faCameraWeb, faTimes } from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import {
  GET_ALL_RECENT_SPACES,
  GET_ALL_SPACES,
  GET_GLOBAL_SPACES,
  GET_MY_SPACE_COUNT,
} from "@graphql/space.graphql";
import { GetAllRecentSpacesQuery, SpaceFragment } from "@type/graphql";
import RecentSpace from "@atomic/organism/Cards/RecentSpace/Community.component";
import {
  faFlagPennant,
  faSearch,
  faSliders,
} from "@fortawesome/pro-regular-svg-icons";
import useInViewPort from "hooks/interface/useInViewPort";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { useRouter } from "next/navigation";

const limit = 12;

const ViewAll = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
  const spaceId = params?.spaceId;
  const [page, setPage] = useState(1);
  const navigation = useNavigation();
  const router = useRouter();
  const {
    data: userRecentSpaces,
    fetchMore: fetchMoreRecent,
    loading: recentSpacesLoading,
  } = useQuery(GET_ALL_RECENT_SPACES, {
    skip: spaceId !== "recent",
    variables: { input: { page, limit } },
  });

  const {
    data: globalSpaces,
    fetchMore: fetchMoreGlobal,
    loading: globalSpacesLoading,
  } = useQuery(GET_GLOBAL_SPACES, {
    skip: spaceId !== "global",
    variables: { input: { page, limit } },
  });

  const {
    data: userSpaces,
    fetchMore: fetchMoreFeatured,
    loading: userSpacesLoading,
  } = useQuery(GET_ALL_SPACES, {
    skip: spaceId !== "featured",
    variables: { input: { page, limit } },
  });

  const viewAllDataObj = useMemo(
    () => ({
      recent: {
        method: "",
        data: userRecentSpaces?.getAllRecentEntities.spaces ?? [],
        categoryName: "Recent Spaces",
        fetchMore: fetchMoreRecent,
        total: userRecentSpaces?.getAllRecentEntities.total ?? 0,
        loading: recentSpacesLoading,
      },
      featured: {
        method: "",
        data: userSpaces?.getAllSpaces.spaces ?? [],
        categoryName: "Featured Communities",
        fetchMore: fetchMoreFeatured,
        total: userSpaces?.getAllSpaces.total ?? 0,
        loading: userSpacesLoading,
      },
      global: {
        method: "",
        data: globalSpaces?.getAllSpacesGlobal.spaces ?? [],
        categoryName: "Featured Communities",
        fetchMore: fetchMoreGlobal,
        total: globalSpaces?.getAllSpacesGlobal.total ?? 0,
        loading: globalSpacesLoading,
      },
    }),
    [
      fetchMoreFeatured,
      fetchMoreGlobal,
      fetchMoreRecent,
      globalSpaces?.getAllSpacesGlobal.spaces,
      globalSpaces?.getAllSpacesGlobal.total,
      globalSpacesLoading,
      recentSpacesLoading,
      userRecentSpaces?.getAllRecentEntities.spaces,
      userRecentSpaces?.getAllRecentEntities.total,
      userSpaces?.getAllSpaces.spaces,
      userSpaces?.getAllSpaces.total,
      userSpacesLoading,
    ],
  );

  const viewAllData = useMemo(() => {
    return viewAllDataObj[spaceId as keyof typeof viewAllDataObj];
  }, [spaceId, viewAllDataObj]);

  const onFetchMore = useCallback(() => {
    if (!viewAllData?.data?.length) return;
    //const fetched = data?.getAllMembersOfASpace?.users.length;
    const total = viewAllData?.total;
    const hasMoreData = total > limit * page;
    if (hasMoreData) {
      viewAllData
        .fetchMore({ variables: { input: { page: page + 1, limit } } })
        .then(() => {
          setPage((prev) => prev + 1);
        });
    }
  }, [page, viewAllData]);

  const targetRef = useRef<HTMLDivElement>(null);
  const inViewport = useInViewPort(targetRef, { rootMargin: "50px" });

  useEffect(() => {
    if (inViewport) onFetchMore();
  }, [inViewport, onFetchMore]);

  return (
    <div>
      <Header tenant={params.tenant} />
      <HideOnDesktop style={{ padding: "2.1875rem 1.2500rem" }}>
        <LinkButtons />
      </HideOnDesktop>
      {/* banner */}
      {/* <div className={styles.hero} style={{ backgroundImage: `url(${banner})` }}>
        <div className={styles.hero__box}>
          <h2>{name} Spaces</h2>
          <p>Where you learn to blend life into your lifestyle</p>
        </div>
      </div> */}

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
            </div>
            <HideOnMobile>
              <LinkButtons />
            </HideOnMobile>
          </div>
          <div
            className={`${styles.discovery} ${styles.discovery__viewAllPageContainer}`}
          >
            <div>
              <div className={styles.headline}>
                <h3>{`${viewAllData?.categoryName}`}</h3>
                <IconButton
                  icon={faTimes}
                  variant="outline"
                  iconColor="gray"
                  className="mr-5"
                  onClick={() => router.push(navigation.toTenant())}
                />
              </div>
              <div className={styles.headlineBottomBorder}> </div>
              <div className={styles.discovery__viewAllCardContainer}>
                <RecentEntities
                  //@ts-ignore
                  entities={viewAllData?.data || []}
                  loading={viewAllData?.loading}
                />
              </div>
              <div ref={targetRef} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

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
        icon={<Icon className="mr-2" icon={faBtHub} size={20} />}
        // counter={mySpaceCount?.getMySpacesCount}
        isMobile={isMd}
      />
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

const RecentEntities = ({
  entities,
  loading = false,
}: {
  entities: GetAllRecentSpacesQuery["getAllRecentEntities"]["spaces"];
  loading?: boolean;
}) => {
  return (
    <>
      {entities?.map((entity) => (
        <SpaceCardWrapper key={entity?._id}>
          <RecentSpace entity={entity} />
        </SpaceCardWrapper>
      ))}
      {loading &&
        [1, 2, 3, 4].map((item) => (
          <SpaceCardWrapper key={item}>
            <RecentSpace.Skeleton />
          </SpaceCardWrapper>
        ))}
    </>
  );
};

const SpaceCardWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className={styles.discovery__card} style={{ paddingRight: 0 }}>
    {children}
  </div>
);

ViewAll.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};

export default ViewAll;
