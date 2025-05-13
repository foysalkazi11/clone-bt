"use client";
import React from "react";
import { NotionRenderer } from "react-notion-x";
import styles from "../page.module.scss";
import useNavigation from "hooks/useNavigation";
import { useSearchParams } from "next/navigation";
import routes from "routes";
import Link from "next/link";
import PreviewSkeleton from "./Skeleton";

interface PreviewProps {
  blocks: any;
  loading: boolean;
}

const Preview = (props: PreviewProps) => {
  const { blocks, loading } = props;
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const workspace = searchParams.get("workspace")!;

  if (loading || !blocks) {
    return <PreviewSkeleton />;
  }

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

// "use client";
// import React from "react";
// import { NotionRenderer } from "react-notion-x";
// import styles from "../page.module.scss";
// import useNavigation from "hooks/useNavigation";
// import { useSearchParams } from "next/navigation";
// import routes from "routes";
// import Link from "next/link";
// import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
// import PreviewSkeleton from "./Skeleton";
// interface PreviewProps {
//   blocks: any;
//   loading: boolean;
// }
// const Preview = (props: PreviewProps) => {
//   const { blocks, loading } = props;
//   const navigation = useNavigation();
//   const searchParams = useSearchParams();
//   const workspace = searchParams.get("workspace")!;

//   return (
//     <section className={styles.page}>
//       <NotionRenderer
//         recordMap={blocks}
//         fullPage={true}
//         darkMode={false}
//         mapPageUrl={(pageId: string) =>
//           navigation.toSpace({
//             page: routes.library.apps,
//             extension: ["notion"],
//             queryParams: { workspace, page: pageId },
//           })
//         }
//         components={{
//           nextLink: Link,
//         }}
//       />
//     </section>
//   );
// };

// export default Preview;
