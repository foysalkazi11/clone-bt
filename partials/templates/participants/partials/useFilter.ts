import {
  JoinDateFilterObject,
  RoleType,
  SpaceType,
  UserFilterInput,
} from "@type/graphql";
import React from "react";

type TFilterCriteriaOption = {
  filterCriteria: string;
  options: string[];
};
const useFilter = (filterCriteriaOption?: TFilterCriteriaOption[]) => {
  const [allTags, setTags] = React.useState<TUserFilterCriteria[]>([]);
  // check if tag exist
  const isTagExist = React.useCallback(
    (filterCriteria: string, value: TUserFilterCriteria["value"]): boolean => {
      return allTags.some(
        (tag) =>
          tag.filterCriteria === filterCriteria &&
          JSON.stringify(tag.value) === JSON.stringify(value),
      );
    },
    [allTags],
  );

  // add tag
  const addTag = React.useCallback(
    (newTag: TUserFilterCriteria) => {
      switch (newTag.filterCriteria) {
        case "Join Date":
          const isExist = allTags.some(
            (tag) => tag.filterCriteria === newTag.filterCriteria,
          );
          isExist
            ? setTags(
                allTags.map((tag) =>
                  tag.filterCriteria === "Join Date" ? newTag : tag,
                ),
              )
            : setTags([...allTags, newTag]);
          break;
        case "Search Text":
          const isExistSearchText = allTags.some(
            (tag) => tag.filterCriteria === newTag.filterCriteria,
          );
          if (isExistSearchText && newTag?.value)
            setTags((prev) =>
              prev.map((tag) =>
                tag.filterCriteria === "Search Text" ? newTag : tag,
              ),
            );
          if (isExistSearchText && !newTag?.value)
            setTags((prev) =>
              prev.filter((tag) => tag.filterCriteria !== "Search Text"),
            );
          if (!isExistSearchText && newTag?.value)
            setTags((prev) => [...prev, newTag]);
          break;

        default:
          if (!isTagExist(newTag.filterCriteria, newTag.value)) {
            setTags([...allTags, newTag]);
          }
          break;
      }
    },
    [allTags, isTagExist],
  );

  // remove tag
  const removeTag = React.useCallback(
    (filterCriteria: string, value: TUserFilterCriteria["value"]) => {
      const filteredTags = allTags.filter(
        (tag) =>
          tag.filterCriteria !== filterCriteria ||
          JSON.stringify(tag.value) !== JSON.stringify(value),
      );
      setTags(filteredTags);
    },
    [allTags],
  );

  // arrange user filter inputs
  const handleArrangeUserFilterInput = React.useCallback(
    (spaceSlug: string = "", allTags: TUserFilterCriteria[] = []) => {
      const userFilterInput: UserFilterInput = {};
      if (spaceSlug) {
        userFilterInput.individualSpace = spaceSlug;
      }

      allTags.forEach((tag) => {
        if (tag.filterCriteria === "Participant Type") {
          if (userFilterInput?.participantsTypes?.length) {
            userFilterInput.participantsTypes.push(
              RoleType[tag.value as keyof typeof RoleType],
            );
          } else {
            userFilterInput.participantsTypes = [
              RoleType[tag.value as keyof typeof RoleType],
            ];
          }
        }

        if (tag.filterCriteria === "Space") {
          if (userFilterInput?.spaceTypes?.length) {
            userFilterInput.spaceTypes.push(
              SpaceType[tag.value as keyof typeof SpaceType],
            );
          } else {
            userFilterInput.spaceTypes = [
              SpaceType[tag.value as keyof typeof SpaceType],
            ];
          }
        }

        if (tag.filterCriteria === "Join Date") {
          userFilterInput.joinDate = tag.value as JoinDateFilterObject;
        }

        if (tag.filterCriteria === "Search Text") {
          userFilterInput.searchText = tag.value as string;
        }
      });
      return userFilterInput;
    },
    [],
  );

  return {
    allTags,
    setTags,
    addTag,
    removeTag,
    isTagExist,
    handleArrangeUserFilterInput,
  };
};

export default useFilter;
