import { useRouter } from "next/navigation";
import { TTenantInfo } from "../page";
import styles from "../page.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/pro-regular-svg-icons";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Link from "next/link";

// formate date input "2024-01-17T10:09:51.208Z" Output: 17.01.24
const formatDate = (dateString: Date) => {
  const date = new Date(dateString);
  const day = date.getDate();
  const month = date.getMonth() + 1; // Months are zero-based, so add 1
  //const year = date.getFullYear() % 100;  Extract last two digits of the year
  const year = date.getFullYear();
  return `${day}.${month < 10 ? "0" + month : month}.${year}`;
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
          src={
            logo || "/assets/images/background/large-product-placeholder.webp"
          }
          alt="logo"
          className={styles.spaceCard__logo}
        />
        <div className={styles.spaceCard__contentBox}>
          <p className={styles.spaceCard__contentHeading}>{tenantName}</p>
          <p className={styles.spaceCard__contentDescription}>{description}</p>
          <div className={styles.spaceCard__contentBottomBox}>
            <p className={styles.spaceCard__contentDescription}>
              Last Visit: {formatDate(lastVisit)}
            </p>
            <p className={styles.spaceCard__contentDescription}>
              {totalMembers} participants
            </p>
          </div>
        </div>
      </div>
      <a href={`/${tenantId}`} className={styles.spaceCard__visitNowBtn}>
        <p className={styles.spaceCard__visitNowBtn__text}>Visit Now</p>
        <div className={styles.spaceCard__visitNowBtn__arrowIcon}>
          <FontAwesomeIcon icon={faChevronRight} fontSize={12} />
        </div>
      </a>
    </div>
  );
};

const TenantCardSkeleton = () => {
  return (
    <div className={styles.tenantCardSkeleton}>
      <Skeleton width={75} height={75} />
      <div className={styles.tenantCardSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  );
};

TenantCard.Skeleton = TenantCardSkeleton;

export default TenantCard;
