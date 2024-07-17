import { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { FileBundleSortEnum, MediaTypeEnum } from "@type/graphql";
import { useEffect, useMemo, useState } from "react";
import {
  faArrowDownArrowUp,
  faChevronDown,
  faCircleUser,
  faFile,
  faFileCircleCheck,
  faImage,
  faLink,
  faMessagePen,
  faSearch,
  faSquareList,
} from "@fortawesome/pro-light-svg-icons";

const useFilterContent = () => {
  const [mediaFilterCriteria, setAMediaFilterCriteria] = useState({
    userId: "",
    fileType: "",
    sortBy: FileBundleSortEnum.Ascending,
    mediaType: MediaTypeEnum.All,
  });

  // const [mediaType, setMediaType] = useState(MediaTypeEnum.All);
  // const [sortBy, setSortBy] = useState(FileBundleSortEnum.Ascending);
  // const [fileType, setFileType] = useState("");
  // const [userId, setUserId] = useState("");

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

    let copyMediaFilterCriteria = { ...mediaFilterCriteria };
    if (key === "sortBy") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        fileType: "",
        userId: "",
        [key]: value,
      };
      // setFileType("");
      // setUserId("");
      // setSortBy(value as FileBundleSortEnum);
    } else if (key === "mediaType") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        fileType: "",
        userId: "",
        [key]: value,
      };
      // setFileType("");
      // setUserId("");
      // setMediaType(value as MediaTypeEnum);
    } else if (key === "fileType") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        mediaType: MediaTypeEnum.File,
        userId: "",
        [key]: value,
      };
      // setUserId("");
      // setMediaType(MediaTypeEnum.File);
      // setFileType(value);
    } else {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        [key]: value,
      };
      // setUserId(value);
    }

    setAMediaFilterCriteria(copyMediaFilterCriteria);
  };

  const menuItems: TMenu[] = useMemo(() => {
    let menu = [
      {
        title: "All",
        icon: faSquareList,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.All),
        isSelected:
          mediaFilterCriteria.mediaType === MediaTypeEnum.All &&
          mediaFilterCriteria.userId === "",
      },
      {
        title: "Image",
        icon: faImage,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.Image),
        isSelected: mediaFilterCriteria.mediaType === MediaTypeEnum.Image,
      },
      {
        title: "File",
        icon: faFile,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.File),
        isSelected:
          mediaFilterCriteria.mediaType === MediaTypeEnum.File &&
          mediaFilterCriteria.fileType === "",
      },
      {
        title: "Links",
        icon: faLink,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.Link),
        isSelected: mediaFilterCriteria.mediaType === MediaTypeEnum.Link,
      },
      {
        title: "Blogs",
        icon: faMessagePen,
        handler: () => updateFilterCriteria("mediaType", MediaTypeEnum.Blog),
        isSelected: mediaFilterCriteria.mediaType === MediaTypeEnum.Blog,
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
        icon: faFileCircleCheck,
        handler: () => {},
        isSelected: true,
      });
    } else {
      menu = menu.filter((item) => item.title !== "Type");
    }

    return menu;
  }, [mediaFilterCriteria?.userId, mediaFilterCriteria?.fileType]);

  //  {
  //     userId,
  //     fileType,
  //     sortBy,
  //     mediaType,
  //   }
  return {
    menuItems,
    mediaFilterCriteria,
    updateFilterCriteria,
  };
};

export default useFilterContent;
