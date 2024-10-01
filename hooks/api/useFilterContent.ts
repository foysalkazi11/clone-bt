import { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { FileBundleSortEnum, MediaTypeEnum } from "@type/graphql";
import { useMemo, useState } from "react";
import {
  faCircleUser,
  faFile,
  faFileCircleCheck,
  faImage,
  faLink,
  faMessagePen,
  faSquareList,
} from "@fortawesome/pro-light-svg-icons";
import { FILE_TYPE_ICONS } from "data/icons";

type TMediaFilterCriteria = {
  userId: string;
  fileType: string;
  sortBy: FileBundleSortEnum;
  mediaType: MediaTypeEnum;
  mediaSelectedType: any;
  tags: string[] | string;
};

const useFilterContent = () => {
  const [mediaFilterCriteria, setAMediaFilterCriteria] =
    useState<TMediaFilterCriteria>({
      userId: "",
      fileType: "",
      sortBy: FileBundleSortEnum.NewFirst,
      mediaType: MediaTypeEnum.All,
      mediaSelectedType: MediaTypeEnum.All,
      tags: [],
    });

  const [fileIcon, setFileIcon] = useState<string>("");

  // Define a type that maps each key to its corresponding value type
  type MediaFilterCriteria = typeof mediaFilterCriteria;

  // Define a type that extracts the value type based on the key
  type MediaFilterCriteriaValue<K extends keyof MediaFilterCriteria> =
    MediaFilterCriteria[K];

  const updateFilterCriteria = <K extends keyof MediaFilterCriteria>(
    key: K,
    value: MediaFilterCriteriaValue<K>,
  ) => {
    if (!key || !value) return;

    let copyMediaFilterCriteria = mediaFilterCriteria;
    if (key === "sortBy") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        fileType: "",
        userId: "",
        [key]: value,
      };
    } else if (key === "mediaType") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        fileType: "",
        userId: "",
        mediaSelectedType: value,
        [key]: value,
      };
    } else if (key === "fileType") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        mediaType: MediaTypeEnum.File,
        mediaSelectedType: value.toUpperCase(),
        userId: "",
        [key]: value,
      };
      const fileIcon = FILE_TYPE_ICONS[value] || "unknown";
      setFileIcon(fileIcon);
    } else if (key === "tags") {
      let currentTags = copyMediaFilterCriteria.tags;
      if (Array.isArray(value)) {
        currentTags = value;
      } else {
        if (Array.isArray(currentTags)) {
          if (currentTags.includes(value)) {
            currentTags = currentTags.filter((tag) => tag !== value);
          } else {
            currentTags.push(value);
          }
        }
      }
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        fileType: "",
        userId: "",
        [key]: currentTags,
      };
    } else {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        mediaSelectedType: "PEOPLE",
        [key]: value,
      };
    }

    setAMediaFilterCriteria(copyMediaFilterCriteria);
  };

  const menuItems: TMenu[] = useMemo(() => {
    let menu = [
      {
        title: "All",
        icon: faSquareList,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.All),
        isSelected: mediaFilterCriteria.mediaSelectedType === MediaTypeEnum.All,
      },
      {
        title: "Image",
        icon: faImage,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.Image),
        isSelected:
          mediaFilterCriteria.mediaSelectedType === MediaTypeEnum.Image,
      },
      {
        title: "File",
        icon: faFile,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.File),
        isSelected:
          mediaFilterCriteria.mediaSelectedType === MediaTypeEnum.File,
      },
      {
        title: "Links",
        icon: faLink,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.Link),
        isSelected:
          mediaFilterCriteria.mediaSelectedType === MediaTypeEnum.Link,
      },
      {
        title: "Blogs",
        icon: faMessagePen,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.Blog),
        isSelected:
          mediaFilterCriteria.mediaSelectedType === MediaTypeEnum.Blog,
      },
    ];

    if (mediaFilterCriteria.userId) {
      menu.push({
        title: "People",
        icon: faCircleUser,
        handler: () => {},
        isSelected: true,
      });
    } else {
      menu = menu.filter((item) => item.title !== "People");
    }
    if (mediaFilterCriteria.fileType) {
      menu.push({
        title: "Type",
        //@ts-ignore
        icon: fileIcon || faFileCircleCheck,
        handler: () => {},
        isSelected: true,
      });
    } else {
      menu = menu.filter((item) => item.title !== "Type");
    }

    return menu;
  }, [
    mediaFilterCriteria?.userId,
    mediaFilterCriteria?.fileType,
    mediaFilterCriteria?.mediaSelectedType,
    fileIcon,
  ]);

  return {
    menuItems,
    mediaFilterCriteria,
    updateFilterCriteria,
  };
};

export default useFilterContent;
