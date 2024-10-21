import React from "react";
import { cookies } from "next/headers";
import { Client } from "@notionhq/client";
import { NotionCompatAPI } from "notion-compat";

import Preview from "../partials/Preview";

// core styles shared by all of react-notion-x (required)
import "react-notion-x/src/styles.css";

// used for code syntax highlighting (optional)
import "prismjs/themes/prism-tomorrow.css";

// used for rendering equations (optional)
import "katex/dist/katex.min.css";

interface NotionEmbedProps {
  params: {
    page: string;
  };
}
const NotionEmbed = async ({ params }: NotionEmbedProps) => {
  const { page } = params;

  const notionToken = cookies().get("notion_token")?.value as string;
  const notion = new NotionCompatAPI(new Client({ auth: notionToken }));

  const recordMap = await notion.getPage(page);
  return (
    <section style={{ overflow: "auto" }}>
      <Preview pageId={page} notionToken={notionToken} recordMap={recordMap} />
    </section>
  );
};

export default NotionEmbed;
