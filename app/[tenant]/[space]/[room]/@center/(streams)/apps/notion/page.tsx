import React, { Fragment } from "react";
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

interface NotionEmbedProps {
  searchParams: {
    workspace: string;
    page: string;
  };
}
const NotionEmbed = async ({ searchParams }: NotionEmbedProps) => {
  const { workspace, page } = searchParams;
  const headersList = headers();
  const token = headersList.get("token");

  let recordMap = null;
  try {
    if (!workspace || !page) throw new Error("Missing workspace or page");
    const data = await addons.get("/notion/token", {
      headers: {
        Authorization: token,
        "x-service-account-id": workspace,
      },
    });
    const notionToken = data.data.data.token;
    console.log({ notionToken, page, workspace });
    const notion = new NotionCompatAPI(new Client({ auth: notionToken }));
    recordMap = await notion.getPage(page);
  } catch (error) {
    console.log(error);
  }
  return (
    <Fragment>
      <Header pageId={page} workspace={workspace} />
      <Preview recordMap={recordMap} />
    </Fragment>
  );
};

export default NotionEmbed;
