import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import styles from "../page.module.scss";
import createNumArray from "utils/arrar/createNumArray";
const numberArray = createNumArray(10);

export const DocsSkeleton = () => {
  return (
    <div className={styles.filesSkeleton}>
      <Skeleton width={45} height={45} />
      <div className={styles.filesSkeleton__content}>
        <Skeleton width={"50%"} />
        <Skeleton width={"100%"} />
      </div>
    </div>
  );
};

export const ImageSkeleton = () => {
  return (
    <div className={styles.gridSkeleton}>
      <Skeleton className={styles.gridSkeleton__image} />
      <div className={styles.gridSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
      {/* <div className={styles.gridSkeleton__menu}>
        <Skeleton circle width={24} height={24} />
        <Skeleton circle width={24} height={24} />
        <Skeleton circle width={24} height={24} />
      </div> */}
    </div>
  );
};

export const DocsLoading = () =>
  numberArray.map((num) => <DocsSkeleton key={num} />);
export const ImageLoading = () =>
  numberArray.map((num) => <ImageSkeleton key={num} />);
