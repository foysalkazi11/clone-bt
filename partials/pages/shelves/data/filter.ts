import { TOption } from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import {
  faSquareList,
  faImage,
  faFile,
  faLink,
  faMessagePen,
} from "@fortawesome/pro-regular-svg-icons";
import { MediaTypeEnum } from "@type/graphql";

export const SHELF_CONTENT_TYPE = [
  {
    title: "All",
    icon: faSquareList,
    value: MediaTypeEnum.All,
  },
  {
    title: "Image",
    icon: faImage,
    value: MediaTypeEnum.Image,
  },
  {
    title: "File",
    icon: faFile,
    value: MediaTypeEnum.File,
  },
  {
    title: "Links",
    icon: faLink,
    value: MediaTypeEnum.Link,
  },
  {
    title: "Blogs",
    icon: faMessagePen,
    value: MediaTypeEnum.Blog,
  },
];
