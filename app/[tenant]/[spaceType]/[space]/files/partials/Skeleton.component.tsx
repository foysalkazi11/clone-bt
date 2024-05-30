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

export const DocsLoading = () => numberArray.map((num) => <DocsSkeleton key={num} />);
