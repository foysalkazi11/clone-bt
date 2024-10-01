import Link from "next/link";
import styles from "./MeetupHeader.module.scss";
import imagePaths from "configs/images";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faChevronRight,
  faTableCellsLarge,
} from "@fortawesome/pro-light-svg-icons";

interface HeaderProps {
  tenant: string;
  breadcrumbMenu?: string[];
}
const MeetupHeader = (props: HeaderProps) => {
  const { tenant, breadcrumbMenu = [] } = props;
  return (
    <header className={styles.header}>
      <div className={styles.header__wrapper}>
        <Link href={`/${tenant}`}>
          <img
            className={styles.header__logo}
            src={imagePaths.tenant.logo(tenant, true)}
            alt="Logo"
          />
        </Link>
        <div className={styles.header__breadcrumbs}>
          <Link
            className={styles.active}
            href={`/${tenant}/space/home/participants`}
          >
            <Icon icon={faTableCellsLarge} size={18} />
            {tenant}
          </Link>
          {breadcrumbMenu.map((menu, index) => (
            <Link
              key={menu}
              className={styles.active}
              href={`/${tenant}/space/home/participants`}
            >
              <Icon icon={faChevronRight} size={16} />
              {menu}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default MeetupHeader;
