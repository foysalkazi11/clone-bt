import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faFilter,
  faMagnifyingGlass,
  faTimes,
} from "@fortawesome/pro-light-svg-icons";
import React from "react";
import styles from "./FilterWithInput.module.scss";

type FilterWithInputProps = React.ComponentPropsWithoutRef<"input"> & {
  //  handler for filter button click
  handleFilterButtonClick?: () => void;
  handleResetInput?: () => void;
};

const FilterWithInput = (props: FilterWithInputProps) => {
  const {
    handleFilterButtonClick = () => {},
    handleResetInput = () => {},
    ...rest
  } = props;
  return (
    <div className={styles.filterWithInputContainer}>
      <IconButton
        icon={faFilter}
        variant="fade"
        size={36}
        iconSize={16}
        onClick={handleFilterButtonClick}
      />
      <div className={styles.filterWithInputContainer__divider} />
      <IconButton
        icon={faMagnifyingGlass}
        variant="fade"
        size={36}
        iconSize={16}
      />
      <input className={styles.filterWithInputContainer__input} {...rest} />
      <IconButton
        onClick={handleResetInput}
        icon={faTimes}
        variant="fade"
        size={36}
        iconSize={16}
      />
    </div>
  );
};

export default FilterWithInput;
