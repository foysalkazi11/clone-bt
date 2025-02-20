import NotionEmbed, {
  NotionEmbedProps,
} from "@atomic/templates/notionCenter/page";
import React from "react";

const NotionEmbedCenter = (props: NotionEmbedProps) => {
  const { searchParams } = props;
  if (!searchParams) return null;

  return <NotionEmbed {...props} />;
};

export default NotionEmbedCenter;
