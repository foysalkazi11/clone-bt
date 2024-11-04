import React from "react";
import { Client } from "@notionhq/client";
import { NotionCompatAPI } from "notion-compat";
import Preview from "./partials/Preview";

// core styles shared by all of react-notion-x (required)
import "react-notion-x/src/styles.css";

// used for code syntax highlighting (optional)
import "prismjs/themes/prism-tomorrow.css";

// used for rendering equations (optional)
import "katex/dist/katex.min.css";
import axios from "library/axios";

interface NotionEmbedProps {
  searchParams: {
    workspace: string;
    page: string;
  };
}
const NotionEmbed = async ({ searchParams }: NotionEmbedProps) => {
  const { workspace, page } = searchParams;
  if (!workspace || !page) return null;

  const data = await axios.get("notion/token", {
    headers: {
      Authorization:
        "eyJraWQiOiJyb3BMbEh4U0RLRENocjJzU0ZOZ2FOZ1JzNUg4M0g1a0xrSThNQ2Nya1hVPSIsImFsZyI6IlJTMjU2In0.eyJzdWIiOiI1NDA4ZTQ2OC00MDQxLTcwYzItMDVjNC00YzY4YjU1ZWZjODUiLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfR1duMndROEtLIiwiY29nbml0bzp1c2VybmFtZSI6IjU0MDhlNDY4LTQwNDEtNzBjMi0wNWM0LTRjNjhiNTVlZmM4NSIsIm9yaWdpbl9qdGkiOiIxNDVkNDYwZS0zZGViLTRiMGYtOTlkNi0xOWNlNGY4MjA4ZjgiLCJhdWQiOiI2OGoxOXNxYWNjbGs4czdnbnEwaXMzN2VibyIsImV2ZW50X2lkIjoiYmQyYmExMmItMTI5Ny00ZmY3LWFjYTAtNDMxNzYwODI0MDgzIiwidG9rZW5fdXNlIjoiaWQiLCJhdXRoX3RpbWUiOjE3MzA3MjgwOTUsImN1c3RvbTp1c2VySW5mbyI6IntcImJsZW5kaW5nXCI6e1widUlkXCI6XCI2NmU5MWMwNGNlN2YxMDcyZTk4ODRjOGNcIixcInJsXCI6XCJPV05FUlwiLFwiZE5cIjpcIldhaGlkXCIsXCJ0SWRcIjpcIjY2ZTkxYzA0Y2U3ZjEwNzJlOTg4NGM4OVwifX0iLCJleHAiOjE3MzA4MTQ0OTMsImlhdCI6MTczMDcyODA5NSwianRpIjoiNjRmYjAwYmEtZDJhOS00ODUyLTg5NDctN2EwNGU2MjZhZjVmIiwiZW1haWwiOiJ3YWhpZGhhdXFlZUBnbWFpbC5jb20ifQ.GhGJ3ekhwjrgO8H1I4ET45OvWZ-mNu0zGcXKon9KCA8uc8ft5zJwwi7FLVhXTc1iCO1iVOSHyOLNmdN4Nnae9du8IWa0Lz1J0WOJ2p6H9E8-eKu0GMBs1JwNVStTSVFz9QkV5CfzQ7x0G0eoGqn8c4yWkOppwEBCQEQuxo2-gvpxdhsHGv3CY72JakpEcx9n1CJixil2nRRNu5YU-YXvrbF9GRZEXwMQGTHZNLPnZ74e4zTzGOBIy5bwXqNmpQZ6MI2Ynmi4sXAI5KS4y0KTSeGTJu-RJLTDaX1lOL0e5LXIFLznCP6N6doGL06VzCok9GH5MUjaKgre42sQMYXNfw",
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
