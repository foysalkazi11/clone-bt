import React from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronRight } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";

import styles from "./Breadcrumb.module.scss";
import { usePathname } from "next/navigation";
export interface IBreadcrumb {
  id: string;
  name: string;
}
const Breadcrumb = (props: { breadcrumbs: IBreadcrumb[] }) => {
  const { breadcrumbs } = props;
  const pathName = usePathname();
  return (
    <div className={styles.breadcrumbs}>
      {breadcrumbs &&
        breadcrumbs.length > 0 &&
        breadcrumbs.map((breadcrumb, index) => (
          <Link
            href={`${pathName}/?folder=${breadcrumb.id}`}
            key={breadcrumb.id}
            className={index + 1 === breadcrumbs.length ? styles.active : ""}
          >
            {index === 0 ? null : <Icon icon={faChevronRight} size={16} />}
            <div>{breadcrumb.name.trim()}</div>
          </Link>
        ))}
    </div>
  );
};

export default Breadcrumb;
