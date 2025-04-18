import React from "react";
import styles from "./SortBy.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { faArrowDownArrowUp } from "@fortawesome/pro-light-svg-icons";
import { FileBundleSortEnum } from "@type/graphql";

interface SortByProps {
  onChange: (sortBy: FileBundleSortEnum) => void;
  sortBy: FileBundleSortEnum;
}
const SortBy = (props: SortByProps) => {
  const { onChange, sortBy } = props;
  return (
    <Menu
      placement="bottom"
      items={[
        {
          title: "A to Z",
          handler: () => onChange(FileBundleSortEnum.Ascending),
          isSelected: sortBy === FileBundleSortEnum.Ascending,
        },
        {
          title: "Z to A",
          handler: () => onChange(FileBundleSortEnum.Descending),
          isSelected: sortBy === FileBundleSortEnum.Descending,
        },
        {
          title: "Newest",
          handler: () => onChange(FileBundleSortEnum.NewFirst),
          isSelected: sortBy === FileBundleSortEnum.NewFirst,
        },
        {
          title: "Oldest",
          handler: () => onChange(FileBundleSortEnum.OldFirst),
          isSelected: sortBy === FileBundleSortEnum.OldFirst,
        },
      ]}
    >
      <button className={styles.sort}>
        <Icon icon={faArrowDownArrowUp} size={15} /> Sort
      </button>
    </Menu>
  );
};

export default SortBy;
