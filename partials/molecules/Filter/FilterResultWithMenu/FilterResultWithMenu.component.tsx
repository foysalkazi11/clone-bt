import React from "react";
import styles from "./FilterResultWithMenu.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBookmark, faClose, faTags, faTimes } from "@fortawesome/pro-light-svg-icons";
import { JoinDateFilterObject } from "@type/graphql";

type TagProps = {
  criteria: TUserFilterCriteria[];
  removeHandler?: (filterCriteria: string, value: TUserFilterCriteria["value"]) => void;
  className?: string;
};

type FilterResultWithMenuProps = {
  // filter results
  filterResults?: number;
  // handle click collection button
  handleAddEntryToCollection?: () => void;
  // handle click tag button
  handleOpenCollectionForm?: () => void;
  // all filter options
  tags?: TagProps;
  // is selected user
  isSelectedEntry?: boolean;
  // is showing single collection items
  isSingleCollectionItems?: boolean;
  // update single collection items
  updateSingleCollectionItems?: (value: string[]) => void;
};
const FilterResultWithMenu = (props: FilterResultWithMenuProps) => {
  const {
    filterResults = 0,
    tags = {
      criteria: [],
      removeHandler: () => {},
      className: "",
    },
    handleAddEntryToCollection = () => {},
    handleOpenCollectionForm = () => {},
    isSelectedEntry = false,
    isSingleCollectionItems = false,
    updateSingleCollectionItems = () => {},
  } = props;
  return (
    <div className={styles.filterResultWithMenu}>
      <p className={styles.filterResultWithMenu__results}>{filterResults + " " + "results"}</p>
      {tags.criteria.length ? (
        <div className={styles.filterResultWithMenu__chipsContainer}>
          {tags.criteria?.map((filter) => (
            <Chip key={JSON.stringify(filter.value)} chip={filter} removeHandler={tags.removeHandler} />
          ))}
        </div>
      ) : null}

      <div className={styles.filterResultWithMenu__icons}>
        {isSelectedEntry ? (
          <IconButton onClick={handleOpenCollectionForm} variant="fade" iconColor="primary" size={36} iconSize={16}>
            <img src={"/icons/tagPlus.svg"} alt="" />
          </IconButton>
        ) : (
          <IconButton
            onClick={handleOpenCollectionForm}
            icon={faTags}
            variant="fade"
            iconColor="primary"
            size={36}
            iconSize={16}
          />
        )}
        {isSingleCollectionItems && (
          <IconButton
            onClick={() => updateSingleCollectionItems([])}
            icon={faClose}
            variant="fade"
            size={36}
            iconSize={16}
          />
        )}
      </div>
    </div>
  );
};

interface ChipProps {
  chip: TUserFilterCriteria;
  removeHandler?: (filterCriteria: string, value: TUserFilterCriteria["value"]) => void;
  style?: React.CSSProperties;
}

// arrange tag for join date
const arrangeTagForJoinDate = (value: JoinDateFilterObject) => {
  let tag = "";
  if (value["after"]) tag = `After : ${value["after"]}`;
  if (value["before"]) tag = `Before : ${value["before"]}`;
  if (value["at"]) tag = `At : ${value["at"]}`;
  if (value["between"]) tag = `Between : ${value["between"]["from"]} - ${value["between"]["to"]}`;

  return tag;
};

const Chip = (props: ChipProps) => {
  const { chip, removeHandler = () => {}, style } = props;
  const value = typeof chip.value === "string" ? chip.value : arrangeTagForJoinDate(chip.value);
  return (
    <div key={chip.filterCriteria} className={styles.chip} style={style}>
      <span className={styles.chip__title}>{value}</span>
      {removeHandler && (
        <IconButton
          icon={faTimes}
          size="1.6rem"
          iconSize="1rem"
          className={styles.chip__remove}
          onClick={() => removeHandler!(chip?.filterCriteria, chip?.value)}
        />
      )}
    </div>
  );
};

export default FilterResultWithMenu;
