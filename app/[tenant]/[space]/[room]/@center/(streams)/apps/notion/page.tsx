// "use client";
import React, { useEffect } from "react";

import { NotionAPI } from "notion-client";
import { parsePageId } from "notion-utils";
import Preview from "./partials/Preview";

// core styles shared by all of react-notion-x (required)
import "react-notion-x/src/styles.css";

// used for code syntax highlighting (optional)
import "prismjs/themes/prism-tomorrow.css";

// used for rendering equations (optional)
import "katex/dist/katex.min.css";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { NOTION } from "data/apps";

const NotionPreview = async () => {
  const notion = new NotionAPI({
    activeUser: "2ed69936-8029-4e99-930d-d53cb6a04fab",
    authToken:
      "v02%3Auser_token_or_cookies%3AaQqvRtRTO9fhRpc9Z_DTfid7zOkeuWR_ZL-8ZorFdg3dxh2pV35bYZLOVKr8wrjG1QwL8lsCS3ijKoX2XOPiEnSpPgv_kB8XxOhGdwvN0h8-A9u-6-INcc-IUFGKW_Cy6RGe",
  });

  const notionUrl = "Spaces-3131642d392244f48f8a4d96e2fc2e56"; // enter your Notion page URL here

  let pageId = null;
  let recordMap = null;

  const notionPageId = parsePageId(notionUrl, { uuid: false });
  if (!notionPageId) {
    return {
      notFound: true,
    };
  }
  pageId = notionPageId;

  // notion.getPage("113363035a368008bd7bccc65f92733d");
  recordMap = await notion.getPage(notionPageId);

  return (
    <section style={{ overflow: "auto" }}>
      <Preview recordMap={recordMap} />
    </section>
  );
};

export default NotionPreview;
