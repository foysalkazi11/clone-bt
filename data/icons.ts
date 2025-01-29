import { MediaTypeEnum } from "@type/graphql";

export const FILE_TYPE_ICONS: { [key: string]: string } = {
  pdf: "pdf-105",
  ai: "ai-61",
  doc: "word-92",
  docx: "word-92",
  txt: "txt-62",
  ppt: "ppt-73",
  pptx: "ppt-73",
  xls: "excel-79",
  xlsx: "excel-79",
  csv: "excel-79",
  zip: "compress-18",
  rar: "compress-18",
  pdfx: "compress-18",
  html: "html",
  psd: "psd",
  unknown: "unknown",
  mp3: "audio",
  mp4: "video",
  [MediaTypeEnum.Image]: "gallery",
  [MediaTypeEnum.Video]: "video",
  [MediaTypeEnum.Audio]: "audio",
  [MediaTypeEnum.Link]: "link",
};

export const DEFAULT_BLOG_PLACEHOLDER = `/assets/images/placeholder/blog.png`;
