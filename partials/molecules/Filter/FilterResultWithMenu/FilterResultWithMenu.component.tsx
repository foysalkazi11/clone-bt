import React from "react";
import styles from "./FilterResultWithMenu.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faBookmark,
  faClose,
  faTags,
  faTimes,
} from "@fortawesome/pro-light-svg-icons";
import { JoinDateFilterObject } from "@type/graphql";
import Tag from "@atomic/atoms/Tag/Tag.component";

type TagProps = {
  criteria: TUserFilterCriteria[];
  removeHandler?: (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ) => void;
  className?: string;
};

type FilterResultWithMenuProps = {
  // filter results
  filterResults?: number;
  // all filter options
  tags?: TagProps;
  // right side menu
  rightSideMenu?: React.ReactNode;
};
const FilterResultWithMenu = (props: FilterResultWithMenuProps) => {
  const {
    filterResults = 0,
    tags = {
      criteria: [],
      removeHandler: () => {},
      className: "",
    },
    rightSideMenu = "",
  } = props;
  return (
    <div className={styles.filterResultWithMenu}>
      <p className={styles.filterResultWithMenu__results}>
        {filterResults + " " + "results"}
      </p>
      {tags.criteria.length ? (
        <div className={styles.filterResultWithMenu__chipsContainer}>
          {tags.criteria?.map((filter) => (
            <Chip
              key={JSON.stringify(filter.value)}
              chip={filter}
              removeHandler={tags.removeHandler}
            />
          ))}
        </div>
      ) : null}

      <div className={styles.filterResultWithMenu__icons}>{rightSideMenu}</div>
    </div>
  );
};

interface ChipProps {
  chip: TUserFilterCriteria;
  removeHandler?: (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ) => void;
  style?: React.CSSProperties;
}

// arrange tag for join date
const arrangeTagForJoinDate = (value: JoinDateFilterObject) => {
  let tag = "";
  if (value["after"]) tag = `After : ${value["after"]}`;
  if (value["before"]) tag = `Before : ${value["before"]}`;
  if (value["at"]) tag = `At : ${value["at"]}`;
  if (value["between"])
    tag = `Between : ${value["between"]["from"]} - ${value["between"]["to"]}`;

  return tag;
};

const Chip = (props: ChipProps) => {
  const { chip, removeHandler = () => {}, style } = props;
  const value =
    typeof chip.value === "string"
      ? chip.value
      : arrangeTagForJoinDate(chip.value);
  return (
    <Tag
      tagName={value}
      onDelete={() => removeHandler!(chip?.filterCriteria, chip?.value)}
    />
    // <div key={chip.filterCriteria} className={styles.chip} style={style}>
    //   <span className={styles.chip__title}>{value}</span>
    //   {removeHandler && (
    //     <IconButton
    //       icon={faTimes}
    //       size="1.0000rem"
    //       iconSize="0.7500rem"
    //       className={styles.chip__remove}
    //       onClick={() => removeHandler!(chip?.filterCriteria, chip?.value)}
    //     />
    //   )}
    // </div>
  );
};

export default FilterResultWithMenu;
