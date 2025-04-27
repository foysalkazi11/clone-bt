"use client";
import React, { useEffect, useState } from "react";
import styles from "./page.module.scss";
import Link from "next/link";
import Button from "@atomic/ui/button/default/Button.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeftToBracket,
  faArrowRight,
  faArrowRightToBracket,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import { useLazyQuery, useQuery } from "@apollo/client";
import { LIST_USER_TENANT_INFO } from "@graphql/tenant.graphql";
import { useUser } from "context/Auth.context";
import { RoleType } from "@type/graphql";
import { useRouter } from "next/navigation";
import routes from "routes";
import TenantCard from "./partials/TenantCard.component";
import createNumArray from "utils/arrar/createNumArray";
import { signOut } from "aws-amplify/auth";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faBars, faTimes } from "@fortawesome/pro-light-svg-icons";
import { ITenantUser } from "utils/server/getUser";
const numberArray = createNumArray(5);

const dashboardLink = [
  {
    name: "Dashboard",
    url: "#",
  },
  {
    name: "Plan",
    url: "#",
  },
  {
    name: "Solutions",
    url: "#",
  },
  {
    name: "Resources",
    url: "#",
  },
] as const;

type TActiveLink = (typeof dashboardLink)[number]["name"];

const Dashboard = () => {
  const user = useUser();
  const { data, loading } = useQuery(LIST_USER_TENANT_INFO, {
    variables: { email: user?.email },
    skip: !user?.email,
  });

  return (
    <div className={styles.dashboardContainer}>
      <Header />
      <div className={styles.contentContainer}>
        {user?.email ? (
          <>
            <WelcomeText userName={user?.name || user?.email} />
            <TenantCardContainer
              loading={loading}
              userEmail={user?.email}
              tenants={data?.listUserTenantInfo}
            />
            <BottomText />
          </>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

const BottomText = () => {
  const router = useRouter();

  const handleRedirect = async () => {
    await signOut();
    router.push(routes.account.join);
  };
  return (
    <div className={styles.bottomTextContainer}>
      <p
        className={`${styles["bottomTextContainer__text"]} ${styles["bottomTextContainer__text--black"]}`}
      >
        Not seeing your spaces?{" "}
      </p>
      <span
        className={`${styles["bottomTextContainer__text"]} ${styles["bottomTextContainer__text--primary"]}`}
        onClick={handleRedirect}
      >
        Try using a different email{" "}
      </span>

      <FontAwesomeIcon
        icon={faArrowRight}
        className={styles.bottomTextContainer__icon}
        onClick={handleRedirect}
      />
    </div>
  );
};

export type TTenantInfo = {
  _id: string;
  banner?: string | null;
  description?: string | null;
  lastVisit?: any | null;
  logo?: string | null;
  tenantId: string;
  tenantName?: string | null;
  tenantPackage?: string | null;
  totalMembers?: number | null;
  userRole?: RoleType | null;
};

type SpaceCardContainerProps = {
  userEmail?: string;
  tenants?: TTenantInfo[];
  loading?: boolean;
};

const TenantCardContainer = ({
  userEmail = "",
  tenants = [],
  loading = false,
}: SpaceCardContainerProps) => {
  return (
    <div className={styles.spaceCardContainer}>
      <p className={styles.spaceCardContainer__spaceEmail}>
        Spaces for {userEmail}
      </p>
      <div className={styles.spaceCardContainer__cardContainer}>
        {loading ? (
          <TenantLoading />
        ) : (
          tenants?.map((tenant) => {
            return <TenantCard key={tenant._id} {...tenant} />;
          })
        )}
      </div>
    </div>
  );
};

const TenantLoading = () =>
  numberArray.map((num) => <TenantCard.Skeleton key={num} />);

const WelcomeText = ({ userName = "Name" }: { userName: string }) => {
  return (
    <h1 className={styles.welcomeText}>
      Welcome back! <span>{userName}</span>{" "}
    </h1>
  );
};

const Header = () => {
  const [activeLink, setActiveLink] = useState<TActiveLink | null>("Dashboard");
  const [openMobileNav, setOpenMobileNav] = useState<boolean>(false);
  const router = useRouter();
  const user = useUser();

  const redirectLogin = () => router.push(routes.account.join);
  const handleSignOut = async () => {
    try {
      await signOut();
      redirectLogin();
    } catch (error) {
      console.log(error);
    }
    // window.location.replace(`/${tenant}`);
  };
  return (
    <>
      <nav className={styles.header}>
        <div className={styles.header__logoContainer}>
          <img
            className={styles.header__logo}
            src="/logo_light.svg"
            alt="logo"
          />
          <p className={styles.header__brandName}>BigTopa</p>
        </div>

        <div className={styles.header__linkContainer}>
          {dashboardLink.map((link, index) => {
            return (
              <Link
                key={link.name + index}
                href={link.url}
                className={`${styles.header__link} ${
                  activeLink === link.name && styles.header__link__active
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
        <div className={styles.header__buttonContainer}>
          {user?.email ? (
            <Button
              style={{
                width: "9.3750rem",
                height: "2.0000rem",
                borderRadius: "6px",
              }}
              variant="contained"
              color="primary"
            >
              <Link href="/account/complete-profile">
                <div className={styles.header__signOutBtn}>
                  <p className={styles.header__signOutBtn__text}>
                    Create Tenant
                  </p>
                  <Icon icon={faPlus} />
                </div>
              </Link>
            </Button>
          ) : null}
          <Button
            onClick={user?.email ? handleSignOut : redirectLogin}
            style={{
              width: "7.3125rem",
              height: "2.0000rem",
              borderRadius: ".3.7500rem",
            }}
            variant="contained"
            color="primary"
          >
            <div className={styles.header__signOutBtn}>
              <p className={styles.header__signOutBtn__text}>
                {user?.email ? "Sign Out" : "Login"}
              </p>
              <FontAwesomeIcon
                icon={
                  user?.email ? faArrowRightToBracket : faArrowLeftToBracket
                }
              />
            </div>
          </Button>
        </div>

        <div className={styles.header__menuBars}>
          <Icon
            size={24}
            icon={openMobileNav ? faTimes : faBars}
            onClick={() => setOpenMobileNav((pre) => !pre)}
          />
        </div>
      </nav>
      <div className={`${styles.mobileNavContainer}`}>
        <MobileNav
          activeLink={activeLink}
          setActiveLink={setActiveLink}
          handleSignOut={user?.email ? handleSignOut : redirectLogin}
          showMenu={openMobileNav}
          user={user}
        />
      </div>
    </>
  );
};

type MobileNavProps = {
  activeLink: TActiveLink | null;
  setActiveLink: React.Dispatch<React.SetStateAction<TActiveLink | null>>;
  handleSignOut: () => void;
  showMenu: boolean;
  user: ITenantUser;
};

const MobileNav = ({
  activeLink,
  setActiveLink,
  handleSignOut,
  showMenu = false,
  user,
}: MobileNavProps) => {
  return (
    <div
      className={`${styles.mobileNavContainer__content} ${showMenu && styles.mobileNavContainer__content__show}`}
    >
      {dashboardLink.map((link, index) => {
        return (
          <Link
            key={link.name + index}
            href={link.url}
            className={`${styles.header__link} ${
              activeLink === link.name && styles.header__link__active
            }`}
          >
            {link.name}
          </Link>
        );
      })}
      <div className={"flex items-center"}>
        {user?.email ? (
          <Button
            className="mr-5"
            style={{
              width: "9.3750rem",
              height: "2.0000rem",
              borderRadius: "6px",
            }}
            variant="contained"
            color="primary"
          >
            <Link href="/account/complete-profile">
              <div className={styles.header__signOutBtn}>
                <p className={styles.header__signOutBtn__text}>Create Tenant</p>
                <Icon icon={faPlus} />
              </div>
            </Link>
          </Button>
        ) : null}
        <Button
          onClick={handleSignOut}
          style={{
            width: "7.3125rem",
            height: "2.0000rem",
            borderRadius: ".3.7500rem",
          }}
          variant="contained"
          color="primary"
        >
          <div className={styles.header__signOutBtn}>
            <p className={styles.header__signOutBtn__text}>
              {user?.email ? "Sign Out" : "Login"}
            </p>
            <FontAwesomeIcon
              icon={user?.email ? faArrowRightToBracket : faArrowLeftToBracket}
            />
          </div>
        </Button>
      </div>
    </div>
  );
};
export default Dashboard;
