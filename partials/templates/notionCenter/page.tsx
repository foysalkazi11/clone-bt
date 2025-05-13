"use client";
import React, { Fragment, useEffect, useState } from "react";
import { Client } from "@notionhq/client";
import { NotionCompatAPI } from "notion-compat";
import Preview from "./partials/Preview";
import "react-notion-x/src/styles.css";
import "prismjs/themes/prism-tomorrow.css";
import "katex/dist/katex.min.css";
import { addons } from "library/axios";
import { useUser } from "context/Auth.context";
import Header from "./partials/Header";
import ErrorDoc from "./partials/Error";
import PreviewSkeleton from "./partials/Skeleton";

export interface NotionEmbedProps {
  searchParams: {
    workspace: string;
    page: string;
  };
}

const NotionEmbed = ({ searchParams }: NotionEmbedProps) => {
  const { workspace, page } = searchParams;
  const { tenant, token } = useUser();
  const [recordMap, setRecordMap] = useState(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotionData = async () => {
      if (!workspace || !page) {
        setLoading(false);
        return;
      }

      try {
        const data = await addons.get("/notion/token", {
          headers: {
            Authorization: token,
            Tenant: tenant,
            "x-service-account-id": workspace,
          },
        });

        const notionToken = data.data.data.token;
        if (!notionToken) {
          setError("Notion token not found");
          return;
        }

        const notion = new NotionCompatAPI(new Client({ auth: notionToken }));
        const pageData = await notion.getPage(page);
        setRecordMap(pageData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchNotionData();
  }, [workspace, page, token, tenant]);

  if (!workspace || !page) return <PreviewSkeleton />;
  if (error) return <ErrorDoc message={error} url={page} />;

  return (
    <Fragment>
      <Header pageId={page} workspace={workspace} />
      <Preview blocks={recordMap} loading={loading} />
    </Fragment>
  );
};

export default NotionEmbed;

// import React, { Fragment } from "react";
// import { Client } from "@notionhq/client";
// import { NotionCompatAPI } from "notion-compat";
// // import NodeCache from "node-cache";

// import Preview from "./partials/Preview";

// // core styles shared by all of react-notion-x (required)
// import "react-notion-x/src/styles.css";

// // used for code syntax highlighting (optional)
// import "prismjs/themes/prism-tomorrow.css";

// // used for rendering equations (optional)
// import "katex/dist/katex.min.css";
// import { addons } from "library/axios";
// import { useUser } from "context/Auth.context";
// import Header from "./partials/Header";
// import ErrorDoc from "./partials/Error";
// import getUser from "utils/server/getUser";
// import PreviewSkeleton from "./partials/Skeleton";

// export interface NotionEmbedProps {
//   searchParams: {
//     workspace: string;
//     page: string;
//   };
// }

// // Initialize cache with a 5-minute TTL (time-to-live)
// // const cache = new NodeCache({ stdTTL: 300 });

// const NotionEmbed = async ({ searchParams }: PageProps) => {
//   console.log(searchParams);
//   const { workspace, page } = searchParams;
//   const { tenant, token } = getUser();

//   let recordMap = null;
//   let error: string | null = null;
//   let loading: boolean = true;

//   if (!workspace || !page) return <PreviewSkeleton />;
//   const accessType = "private"; // "public" or "private"

//   // Create a unique cache key using tenant, workspace, and page
//   const cacheKey = `${tenant}-${workspace}-${page}`;
//   recordMap = null;
//   recordMap = null;

//   if (!recordMap) {
//     try {
//       const data = await addons.get("/notion/token", {
//         headers: {
//           Authorization: token,
//           Tenant: tenant,
//           "x-service-account-id": workspace,
//         },
//       });

//       const notionToken = data.data.data.token;
//       if (!notionToken) {
//         error = "Notion token not found";
//         return <ErrorDoc message={error} url={page} />;
//       }
//       console.log("notionToken", notionToken);
//       const notion = new NotionCompatAPI(new Client({ auth: notionToken }));
//       recordMap = await notion.getPage(page);

//       if (recordMap) {
//         // Note: we need to cache the recordMap for each page
//         // cache.set(cacheKey, recordMap);
//       }
//     } catch (err: any) {
//       error = err.message;
//     } finally {
//       loading = false;
//     }
//   } else {
//     loading = false;
//   }

//   return (
//     <Fragment>
//       <Header pageId={page} workspace={workspace} />
//       {error ? (
//         <ErrorDoc message={error} url={page} />
//       ) : (
//         <Preview blocks={recordMap} loading={loading} />
//       )}
//     </Fragment>
//   );
// };

// export default NotionEmbed;
