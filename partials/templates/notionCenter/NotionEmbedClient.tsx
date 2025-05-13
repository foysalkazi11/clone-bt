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
import { useSearchParams } from "next/navigation";

export interface NotionEmbedProps {
  searchParams: {
    workspace: string;
    page: string;
  };
}

const NotionEmbedClient = () => {
  const searchParams = useSearchParams();
  const workspace = searchParams.get("workspace");
  const page = searchParams.get("page");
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

export default NotionEmbedClient;
