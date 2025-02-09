import React, { Fragment, Suspense } from "react";
import { Client } from "@notionhq/client";
import { NotionCompatAPI } from "notion-compat";
import { headers } from "next/headers";
import Preview from "./partials/Preview";

// core styles shared by all of react-notion-x (required)
import "react-notion-x/src/styles.css";

// used for code syntax highlighting (optional)
import "prismjs/themes/prism-tomorrow.css";

// used for rendering equations (optional)
import "katex/dist/katex.min.css";
import { addons } from "library/axios";
import { useUser } from "context/Auth.context";
import Header from "./partials/Header";
import ErrorDoc from "./partials/Error";
import getUser from "utils/server/getUser";
import PreviewSkeleton from "./partials/Skeleton";

interface NotionEmbedProps {
  searchParams: {
    workspace: string;
    page: string;
  };
}

const NotionEmbed = async ({ searchParams }: NotionEmbedProps) => {
  const { workspace, page } = searchParams;
  const { tenant, token } = getUser();
  // const headersList = headers();
  // const token = headersList.get("token");
  // const tenant = headersList.get("x-tenant-id");

  let recordMap = null;
  let error: string | null = null;
  let loading: boolean = true;

  if (!workspace || !page) return <PreviewSkeleton />;
  const accessType = "private"; // "public" or "private"
  try {
    // const resp = await addons.get(`/notion/page/${page}/data/${accessType}`, {
    //   headers: {
    //     Authorization: token,
    //     Tenant: tenant,
    //     "x-service-account-id": workspace,
    //   },
    // });
    // recordMap = resp.data.data;

    const data = await addons.get("/notion/token", {
      headers: {
        Authorization: token,
        Tenant: tenant,
        "x-service-account-id": workspace,
      },
    });

    const notionToken = data.data.data.token;
    const notion = new NotionCompatAPI(new Client({ auth: notionToken }));
    recordMap = await notion.getPage(page);
  } catch (err: any) {
    error = err.message;
  } finally {
    // if (!workspace || !page) loading = true;
    // else loading = false;
  }
  return (
    <Fragment>
      <Header pageId={page} workspace={workspace} />
      {error ? (
        <ErrorDoc message={error} url={page} />
      ) : (
        <Preview blocks={recordMap} loading={loading} />
      )}
    </Fragment>
  );
};

export default NotionEmbed;
