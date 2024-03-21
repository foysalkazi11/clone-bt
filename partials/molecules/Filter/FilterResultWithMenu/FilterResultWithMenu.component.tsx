import React from "react";
import styles from "./FilterResultWithMenu.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBookmark, faTags } from "@fortawesome/pro-light-svg-icons";

type FilterResultWithMenuProps = {
  // filter results
  filterResults?: number;
  // handle click collection button
  handleClickCollectionButton?: () => void;
  // handle click tag button
  handleClickTagButton?: () => void;
};
const FilterResultWithMenu = (props: FilterResultWithMenuProps) => {
  const { filterResults = 0 } = props;
  return (
    <div className={styles.filterResultWithMenu}>
      <p className={styles.filterResultWithMenu__results}>{filterResults + " " + "results"}</p>
      <div className={styles.filterResultWithMenu__icons}>
        <IconButton icon={faTags} variant="fade" size={36} iconSize={20} />
        <IconButton icon={faBookmark} variant="fade" size={36} iconSize={20} />
      </div>
    </div>
  );
};

export default FilterResultWithMenu;
