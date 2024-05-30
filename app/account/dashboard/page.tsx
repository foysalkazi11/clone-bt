"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Link from "next/link";
import Button from "@atomic/atoms/Button/Button.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowRightToBracket, faChevronRight } from "@fortawesome/pro-regular-svg-icons";
import { useQuery } from "@apollo/client";
import { LIST_USER_TENANT_INFO } from "@graphql/tenant.graphql";
import { useUser } from "context/Auth.context";
import { ListUserTenantInfoQuery, RoleType } from "@type/graphql";
import { useRouter } from "next/navigation";
import routes from "routes";

// formate date input "2024-01-17T10:09:51.208Z" Output: 17.01.24
function formatDate(dateString: Date) {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.getMonth() + 1; // Months are zero-based, so add 1
  const year = date.getFullYear() % 100; // Extract last two digits of the year
  return `${day}.${month < 10 ? "0" + month : month}.${year}`;
}

const dashboardLink = [
  {
    name: "Home",
    url: "#",
  },
  {
    name: "Product",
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
  const { data, loading, error } = useQuery(LIST_USER_TENANT_INFO, {
    variables: {
      email: "wahidhoquee@gmail.com",
    },
  });
  const user = useUser();

  return (
    <div className={styles.dashboardContainer}>
      <Header />
      <WelcomeText userName={user?.name || user?.email} />
      <TenantCardContainer userEmail={user?.email} tenants={data?.listUserTenantInfo} />
      <BottomText />
    </div>
  );
};

const BottomText = () => {
  const router = useRouter();

  const handleRedirect = () => {
    router.push(routes.account.register);
  };
  return (
    <div className={styles.bottomTextContainer}>
      <p className={styles["bottomTextContainer__text--black"]}>Not seeing your workspace?</p>
      <p className={styles["bottomTextContainer__text--primary"]} onClick={handleRedirect}>
        Try using a different email{" "}
      </p>
      <FontAwesomeIcon icon={faArrowRight} className={styles.bottomTextContainer__icon} onClick={handleRedirect} />
    </div>
  );
};

type TTenantInfo = {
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
};

const TenantCardContainer = ({ userEmail = "", tenants = [] }: SpaceCardContainerProps) => {
  return (
    <div className={styles.spaceCardContainer}>
      <p className={styles.spaceCardContainer__spaceEmail}>Space for {userEmail}</p>
      <div className={styles.spaceCardContainer__cardContainer}>
        {tenants?.map((tenant) => {
          return <TenantCard key={tenant._id} {...tenant} />;
        })}
      </div>
    </div>
  );
};

const TenantCard = ({
  logo,
  description = "",
  lastVisit = new Date(),
  tenantName = "",
  totalMembers = 0,
  tenantId = "",
}: TTenantInfo) => {
  const router = useRouter();

  const handleVisitTenant = (tenantId: string) => {
    router.push(`/${tenantId}`);
  };
  return (
    <div className={styles.spaceCard}>
      <div className={styles.spaceCard__contentContainer}>
        <img
          src={(logo as string) || "/background/large-product-placeholder.webp"}
          alt="logo"
          className={styles.spaceCard__logo}
        />
        <div className={styles.spaceCard__contentBox}>
          <p className={styles.spaceCard__contentHeading}>{tenantName}</p>
          <p className={styles.spaceCard__contentDescription}>{description}</p>
          <div className={styles.spaceCard__contentBottomBox}>
            <p className={styles.spaceCard__contentDescription}>Last Visit: {formatDate(lastVisit)}</p>
            <p className={styles.spaceCard__contentDescription}>{totalMembers} members</p>
          </div>
        </div>
      </div>
      <button className={styles.spaceCard__visitNowBtn} onClick={() => handleVisitTenant(tenantId)}>
        <p className={styles.spaceCard__visitNowBtn__text}>Visit Now</p>
        <div className={styles.spaceCard__visitNowBtn__arrowIcon}>
          <FontAwesomeIcon icon={faChevronRight} fontSize={12} />
        </div>
      </button>
    </div>
  );
};

const WelcomeText = ({ userName = "Name" }: { userName: string }) => {
  return (
    <h1 className={styles.welcomeText}>
      Welcome back <span>{userName}</span>{" "}
    </h1>
  );
};

const Header = () => {
  const [activeLink, setActiveLink] = useState<TActiveLink | null>(null);
  return (
    <header className={styles.header}>
      <div className={styles.header__logoContainer}>
        <img className={styles.header__logo} src="/logo_primary.svg" alt="logo" />
        <p className={styles.header__brandName}>BigTopa</p>
      </div>

      <div className={styles.header__linkContainer}>
        {dashboardLink.map((link, index) => {
          return (
            <Link
              key={link.name + index}
              href={link.url}
              className={`${styles.header__link} ${activeLink === link.name && styles.header__link__active}`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
      <Button style={{ width: "11.7rem", height: "3.2rem", borderRadius: ".6rem" }}>
        <div className={styles.header__signOutBtn}>
          <p className={styles.header__signOutBtn__text}>Sign Out</p>
          <FontAwesomeIcon icon={faArrowRightToBracket} />
        </div>
      </Button>
    </header>
  );
};
export default Dashboard;
