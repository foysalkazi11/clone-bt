"use client";
import React from "react";
import { NotionRenderer } from "react-notion-x";
import styles from "../page.module.scss";
import useNavigation from "hooks/useNavigation";
import { useSearchParams } from "next/navigation";
import routes from "routes";
import Link from "next/link";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
interface PreviewProps {
  blocks: any;
  loading: boolean;
}
const Preview = (props: PreviewProps) => {
  const { blocks, loading } = props;
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const workspace = searchParams.get("workspace")!;

  if (!workspace) return <PreviewSkeleton />;
  return (
    <section className={styles.page}>
      <NotionRenderer
        recordMap={blocks}
        fullPage={true}
        darkMode={false}
        mapPageUrl={(pageId: string) =>
          navigation.toSpace({
            page: routes.library.apps,
            extension: ["notion"],
            queryParams: { workspace, page: pageId },
          })
        }
        components={{
          nextLink: Link,
        }}
      />
    </section>
  );
};

export default Preview;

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
