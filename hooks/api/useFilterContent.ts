import { FileBundleSortEnum, MediaTypeEnum } from "@type/graphql";
import { useState } from "react";

const useFilterContent = () => {
  const [mediaFilterCriteria, setAMediaFilterCriteria] = useState({
    userId: "",
    fileType: "",
    sortBy: FileBundleSortEnum.Ascending,
    mediaType: MediaTypeEnum.All,
  });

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
    if (key === "sortBy" || key === "mediaType") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        fileType: "",
        userId: "",
        [key]: value,
      };
    } else if (key === "fileType") {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        mediaType: MediaTypeEnum.File,
        userId: "",
        [key]: value,
      };
    } else {
      copyMediaFilterCriteria = {
        ...copyMediaFilterCriteria,
        [key]: value,
      };
    }

    setAMediaFilterCriteria(copyMediaFilterCriteria);
  };

  return {
    mediaFilterCriteria,
    updateFilterCriteria,
  };
};

export default useFilterContent;
