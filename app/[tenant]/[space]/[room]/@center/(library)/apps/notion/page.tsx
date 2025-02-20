import NotionEmbed from "@atomic/templates/notionCenter/page";
import React from "react";

const NotionEmbedCenter = (props: PageProps) => {
  const { searchParams } = props;
  if (!searchParams) return null;

  return <NotionEmbed {...props} />;
};

export default NotionEmbedCenter;
