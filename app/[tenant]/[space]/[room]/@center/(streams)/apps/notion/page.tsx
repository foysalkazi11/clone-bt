import React from "react";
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
import axios from "library/axios";
import { useUser } from "context/Auth.context";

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

  if (!workspace || !page) return null;

  const data = await axios.get("notion/token", {
    headers: {
      Authorization: token,
      "x-service-app-id": workspace,
    },
  });
  const notionToken = data.data.data.token;
  const notion = new NotionCompatAPI(new Client({ auth: notionToken }));
  const recordMap = await notion.getPage(page);
  return (
    <section style={{ overflow: "auto" }}>
      <Preview pageId={page} notionToken={notionToken} recordMap={recordMap} />
    </section>
  );
};

export default NotionEmbed;
