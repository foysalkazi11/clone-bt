import React from "react";
import { Client } from "@notionhq/client";
import { NotionCompatAPI } from "notion-compat";
import Preview from "../partials/Preview";

// core styles shared by all of react-notion-x (required)
import "react-notion-x/src/styles.css";

// used for code syntax highlighting (optional)
import "prismjs/themes/prism-tomorrow.css";

// used for rendering equations (optional)
import "katex/dist/katex.min.css";
import { cookies } from "next/headers";

interface NotionEmbedProps {
  params: {
    page: string;
  };
}
const NotionEmbed = async ({ params }: NotionEmbedProps) => {
  const { page } = params;
  const accessToken = cookies().get("notion_token")?.value;
  const notion = new NotionCompatAPI(new Client({ auth: accessToken }));
  const recordMap = await notion.getPage(page);
  return (
    <section style={{ overflow: "auto" }}>
      <Preview recordMap={recordMap} />
    </section>
  );
};

export default NotionEmbed;
