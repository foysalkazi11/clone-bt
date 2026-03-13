import NotionEmbed from "@atomic/templates/notionCenter/page";
import React from "react";

const NotionEmbedCenter = (props: AppPageProps) => {
  if (!props.searchParams) return null;
  return <NotionEmbed {...props} />;
};

export default NotionEmbedCenter;
