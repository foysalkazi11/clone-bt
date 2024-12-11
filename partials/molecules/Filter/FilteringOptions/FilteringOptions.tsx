import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import styles from "./FilteringOptions.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faFilter } from "@fortawesome/pro-solid-svg-icons";
import {
  faChevronLeft,
  faChevronRight,
  faClose,
} from "@fortawesome/pro-light-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DateSelect from "./partials/DateSelect/DateSelect.component";

type TJoinDateOption = "After" | "At" | "Before" | "Between" | "";

export type TFilterCriteriaOption = {
  filterCriteria: string;
  type?: "Date";
  options: string[];
};

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

type FilteringOptionsProps = {
  onClose?: () => void;
  isTagExist?: (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ) => boolean;
  addTag?: (newTag: TUserFilterCriteria) => void;
  spaceSlug?: string;
  filterCriteriaOption?: TFilterCriteriaOption[];
};

const FilteringOptions = ({
  onClose,
  isTagExist,
  addTag,
  spaceSlug = "",
  filterCriteriaOption = [],
}: FilteringOptionsProps) => {
  const [activeFilterOption, setActiveFilterOption] = useState<null | number>(
    null,
  );

  return (
    <div className={styles.participantFilterCriteria}>
      <FilterHeader onClose={onClose} />

      {activeFilterOption !== null && (
        <SingleFilterCriteria
          {...filterCriteriaOption[activeFilterOption]}
          setActiveFilterOption={setActiveFilterOption}
          index={activeFilterOption}
          isExpandedByDefault
          isTagExist={isTagExist}
          addTag={addTag}
        />
      )}
      {activeFilterOption === null &&
        filterCriteriaOption?.map((filter, index) => {
          return (
            <SingleFilterCriteria
              key={filter.filterCriteria}
              {...filter}
              setActiveFilterOption={setActiveFilterOption}
              index={index}
              isTagExist={isTagExist}
              addTag={addTag}
            />
          );
        })}
    </div>
  );
};

type SingleFilterCriteriaProps = TFilterCriteriaOption & {
  setActiveFilterOption: React.Dispatch<SetStateAction<number | null>>;
  index: number;
  isExpandedByDefault?: boolean;
  isTagExist?: (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ) => boolean;
  addTag?: (newTag: TUserFilterCriteria) => void;
};

const SingleFilterCriteria = (props: SingleFilterCriteriaProps) => {
  const {
    filterCriteria,
    options,
    type,
    setActiveFilterOption,
    index,
    isExpandedByDefault = false,
    isTagExist,
    addTag,
  } = props;
  const [isExpand, setIsExpand] = useState(false);

  const toggleExpand = (index: number | null) => {
    setActiveFilterOption(index);
    setIsExpand(!isExpand);
  };

  useEffect(() => {
    if (isExpandedByDefault) {
      setIsExpand(isExpandedByDefault);
    }
  }, [isExpandedByDefault]);
  return (
    <div>
      <div className={styles.filterCriteriaSingleContainer}>
        {isExpand ? (
          <div
            className={styles.filterCriteriaSingleContainer__contentIsExpanded}
            onClick={() => toggleExpand(null)}
          >
            <FontAwesomeIcon
              icon={faChevronLeft}
              className={styles.filterCriteriaSingleContainer__arrowIcon}
            />
            <p className={styles.filterCriteriaSingleContainer__title}>
              {filterCriteria}
            </p>
          </div>
        ) : (
          <div
            className={styles.filterCriteriaSingleContainer__content}
            onClick={() => toggleExpand(index)}
          >
            <p className={styles.filterCriteriaSingleContainer__title}>
              {filterCriteria}
            </p>
            <FontAwesomeIcon
              icon={faChevronRight}
              className={styles.filterCriteriaSingleContainer__arrowIcon}
            />
          </div>
        )}
      </div>
      {isExpand && (
        <FilterCriteriaOptions
          options={options}
          filterCriteria={filterCriteria}
          type={type}
          isTagExist={isTagExist}
          addTag={addTag}
        />
      )}
    </div>
  );
};

type FilterCriteriaOptionsProps = TFilterCriteriaOption & {
  isTagExist?: (
    filterCriteria: string,
    value: TUserFilterCriteria["value"],
  ) => boolean;
  addTag?: (newTag: TUserFilterCriteria) => void;
};

const FilterCriteriaOptions = ({
  filterCriteria,
  type,
  options,
  isTagExist = () => false,
  addTag = () => {},
}: FilterCriteriaOptionsProps) => {
  const memoizedIsTagExist = useMemo(() => isTagExist, [isTagExist]);

  if (filterCriteria === "Join Date" || type === "Date") {
    return (
      <div className={styles.filterCriteriaOptionsContainer}>
        <DateSelect addTag={addTag} />
      </div>
    );
  }
  return (
    <div className={styles.filterCriteriaOptionsContainer}>
      <div className={styles.filterCriteriaOptionsContainer__optionsContainer}>
        {options?.map((option, index) => {
          return (
            <p
              onClick={() => addTag({ filterCriteria, value: option })}
              key={option}
              className={`${styles.filterCriteriaOptionsContainer__option} ${
                memoizedIsTagExist(filterCriteria, option)
                  ? styles.filterCriteriaOptionsContainer__option__active
                  : ""
              }`}
            >
              {option}
            </p>
          );
        })}
      </div>
    </div>
  );
};

type FilterHeaderProps = {
  onClose?: () => void;
};

const FilterHeader = ({ onClose }: FilterHeaderProps) => {
  return (
    <div className={styles.participantFilterCriteria__headerContainer}>
      <div className={styles.participantFilterCriteria__header}>
        <div className={styles.participantFilterCriteria__header__leftSide}>
          <IconButton
            icon={faFilter}
            variant="fade"
            size={36}
            iconSize={24}
            iconColor="#fe5d1f"
          />
          <p className={styles.participantFilterCriteria__title}>Filters</p>
        </div>
        <IconButton
          className={styles.participantFilterCriteria__header__rightSide}
          icon={faClose}
          variant="fade"
          size={26}
          iconSize={16}
          onClick={onClose}
        />
      </div>
    </div>
  );
};

export default FilteringOptions;
