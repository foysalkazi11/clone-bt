import React from "react";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import styles from "../page.module.scss";

const PreviewSkeleton = () => {
  return (
    <section className={styles.pageSkeleton}>
      <Skeleton height={24} width={250} className="mb-10" />
      <div className={styles.pageSkeleton__hero}>
        <Skeleton height={200} className="mb-10" />
        <Skeleton
          height={100}
          width={100}
          containerClassName={styles.pageSkeleton__logo}
        />
      </div>
      <Skeleton height={32} width={400} className="mt-20 mb-30" />
      <Skeleton line={7} height={16} className="mb-10" />
      <Skeleton height={28} width={400} className="mt-20 mb-30" />
      <Skeleton line={7} height={16} className="mb-10" />
    </section>
  );
};

export default PreviewSkeleton;
