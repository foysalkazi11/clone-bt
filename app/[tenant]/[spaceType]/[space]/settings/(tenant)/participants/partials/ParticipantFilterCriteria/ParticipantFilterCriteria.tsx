import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import styles from "./ParticipantFilterCriteria.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faFilter } from "@fortawesome/pro-solid-svg-icons";
import { faChevronLeft, faChevronRight, faClose } from "@fortawesome/pro-light-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DatePickerModal from "../dataPickerModal/DatePickerModal.component";

function formatDate(dateString: ValuePiece) {
  if (!dateString) {
    return "";
  }
  // Create a new Date object from the provided date string
  const date = new Date(dateString);

  // Extract year, month, and day from the date object
  const year = date.getFullYear();

  // JavaScript months are 0-based, so we add 1 to get the correct month
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  // Concatenate the year, month, and day with '-' separator
  const formattedDate = `${year}-${month}-${day}`;

  return formattedDate;
}

type TJoinDateOption = "After" | "At" | "Before" | "Between" | "";

type TFilterCriteriaOption = {
  filterCriteria: string;
  options: string[];
};

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

type ParticipantFilterCriteriaProps = {
  onClose?: () => void;
  isTagExist?: (filterCriteria: string, value: TUserFilterCriteria["value"]) => boolean;
  addTag?: (newTag: TUserFilterCriteria) => void;
  spaceSlug?: string;
};

const ParticipantFilterCriteria = ({ onClose, isTagExist, addTag, spaceSlug = "" }: ParticipantFilterCriteriaProps) => {
  const [activeFilterOption, setActiveFilterOption] = useState<null | number>(null);
  const [datePickerOptions, setDatePickerOptions] = useState<"date" | "dateRange" | null>(null);
  const [joinDateOption, setJoinDateOption] = useState<TJoinDateOption>("");

  const participantFilterCriteria: TFilterCriteriaOption[] = useMemo(() => {
    let filterCriteria = [
      {
        filterCriteria: "Participant Type",
        options: spaceSlug
          ? ["Member", "User", "Guest", "Moderator", "Facilitator", "All"]
          : ["Member", "Owner", "User", "Admin", "Organizer", "All"],
      },
      {
        filterCriteria: "Space",
        options: ["Work", "Provider", "Community", "Event"],
      },
      {
        filterCriteria: "Membership",
        options: [],
      },
      {
        filterCriteria: "Join Date",
        options: ["After", "At", "Before", "Between"],
      },
    ];

    if (spaceSlug) {
      filterCriteria.splice(1, 1); // Remove 'Space' option if spaceSlug  provided
    }

    return filterCriteria;
  }, [spaceSlug]);

  const closeDatePicker = () => {
    setDatePickerOptions(null);
    setJoinDateOption("");
  };

  const handleAddTag = (newTag: TUserFilterCriteria) => {
    if (newTag.filterCriteria === "Join Date") {
      newTag.value !== "Between" ? setDatePickerOptions("date") : setDatePickerOptions("dateRange");
      setJoinDateOption(newTag.value as TJoinDateOption);
    } else {
      addTag && addTag(newTag);
    }
  };

  const handleApplyDatePicker = (value: Value) => {
    if (datePickerOptions === "date") {
      const date = formatDate(value as ValuePiece);
      addTag && addTag({ filterCriteria: "Join Date", value: { [joinDateOption.toLowerCase()]: date } });
      closeDatePicker();
    }
    if (datePickerOptions === "dateRange") {
      const [dateFrom, dateTo] = value as [ValuePiece, ValuePiece];
      const dateBetweenForm = formatDate(dateFrom);
      const dateBetweenTo = formatDate(dateTo);
      addTag &&
        addTag({ filterCriteria: "Join Date", value: { between: { from: dateBetweenForm, to: dateBetweenTo } } });
      closeDatePicker();
    }
  };

  return (
    <div className={styles.participantFilterCriteria}>
      <DatePickerModal
        show={!!datePickerOptions}
        hideModal={closeDatePicker}
        datePickerOptions={datePickerOptions}
        onApply={handleApplyDatePicker}
      />
      <FilterHeader onClose={onClose} />

      {activeFilterOption !== null && (
        <SingleFilterCriteria
          {...participantFilterCriteria[activeFilterOption]}
          setActiveFilterOption={setActiveFilterOption}
          index={activeFilterOption}
          isExpandedByDefault
          isTagExist={isTagExist}
          addTag={handleAddTag}
        />
      )}
      {activeFilterOption === null &&
        participantFilterCriteria?.map((filter, index) => {
          return (
            <SingleFilterCriteria
              key={filter.filterCriteria}
              {...filter}
              setActiveFilterOption={setActiveFilterOption}
              index={index}
              isTagExist={isTagExist}
              addTag={handleAddTag}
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
  isTagExist?: (filterCriteria: string, value: TUserFilterCriteria["value"]) => boolean;
  addTag?: (newTag: TUserFilterCriteria) => void;
};

const SingleFilterCriteria = (props: SingleFilterCriteriaProps) => {
  const {
    filterCriteria,
    options,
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
          <div className={styles.filterCriteriaSingleContainer__contentIsExpanded} onClick={() => toggleExpand(null)}>
            <FontAwesomeIcon icon={faChevronLeft} className={styles.filterCriteriaSingleContainer__arrowIcon} />
            <p className={styles.filterCriteriaSingleContainer__title}>{filterCriteria}</p>
          </div>
        ) : (
          <div className={styles.filterCriteriaSingleContainer__content} onClick={() => toggleExpand(index)}>
            <p className={styles.filterCriteriaSingleContainer__title}>{filterCriteria}</p>
            <FontAwesomeIcon icon={faChevronRight} className={styles.filterCriteriaSingleContainer__arrowIcon} />
          </div>
        )}
      </div>
      {isExpand && (
        <FilterCriteriaOptions
          options={options}
          filterCriteria={filterCriteria}
          isTagExist={isTagExist}
          addTag={addTag}
        />
      )}
    </div>
  );
};

type FilterCriteriaOptionsProps = TFilterCriteriaOption & {
  isTagExist?: (filterCriteria: string, value: TUserFilterCriteria["value"]) => boolean;
  addTag?: (newTag: TUserFilterCriteria) => void;
};

const FilterCriteriaOptions = ({
  filterCriteria,
  options,
  isTagExist = () => false,
  addTag = () => {},
}: FilterCriteriaOptionsProps) => {
  const memoizedIsTagExist = useMemo(() => isTagExist, [isTagExist]);
  return (
    <div className={styles.filterCriteriaOptionsContainer}>
      <div className={styles.filterCriteriaOptionsContainer__optionsContainer}>
        {options?.map((option, index) => {
          return (
            <p
              onClick={() => addTag({ filterCriteria, value: option })}
              key={option}
              className={`${styles.filterCriteriaOptionsContainer__option} ${
                memoizedIsTagExist(filterCriteria, option) ? styles.filterCriteriaOptionsContainer__option__active : ""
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
          <IconButton icon={faFilter} variant="fade" size={36} iconSize={24} iconColor="#fe5d1f" />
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

export default ParticipantFilterCriteria;
