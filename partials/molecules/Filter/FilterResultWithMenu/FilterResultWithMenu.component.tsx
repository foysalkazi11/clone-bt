import React from "react";
import styles from "./FilterResultWithMenu.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBookmark, faTags } from "@fortawesome/pro-light-svg-icons";
import tagPlus from "./../../../../public/icons/tagPlus.svg";
import Chips from "@atomic/molecules/Chips/Chips.component";

type TagProps = {
  chips: string[];
  removeHandler?: (id: string) => void;
  className?: string;
};

type FilterResultWithMenuProps = {
  // filter results
  filterResults?: number;
  // handle click collection button
  handleAddToCollection?: () => void;
  // handle click tag button
  handleOpenCollectionForm?: () => void;
  // all filter options
  tags?: TagProps;
};
const FilterResultWithMenu = (props: FilterResultWithMenuProps) => {
  const {
    filterResults = 0,
    tags = {
      chips: [],
      removeHandler: () => {},
      className: "",
    },
    handleAddToCollection = () => {},
    handleOpenCollectionForm = () => {},
  } = props;
  return (
    <div className={styles.filterResultWithMenu}>
      <p className={styles.filterResultWithMenu__results}>{filterResults + " " + "results"}</p>
      {tags.chips.length ? (
        <div className={styles.filterResultWithMenu__chipsContainer}>
          <Chips {...tags} />
        </div>
      ) : null}

      <div className={styles.filterResultWithMenu__icons}>
        <IconButton onClick={handleAddToCollection} variant="fade" size={36} iconSize={16}>
          <img src={"/icons/tagPlus.svg"} alt="" />
        </IconButton>

        <IconButton onClick={handleOpenCollectionForm} icon={faTags} variant="fade" size={36} iconSize={16} />
      </div>
    </div>
  );
};

export default FilterResultWithMenu;
