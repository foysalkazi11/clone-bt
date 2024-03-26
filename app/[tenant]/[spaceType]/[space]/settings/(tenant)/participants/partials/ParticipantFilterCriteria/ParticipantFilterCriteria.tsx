import React, { SetStateAction, useEffect, useMemo, useState } from "react";
import styles from "./ParticipantFilterCriteria.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faFilter } from "@fortawesome/pro-solid-svg-icons";
import { faChevronLeft, faChevronRight, faClose } from "@fortawesome/pro-light-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type OptionsType = string;
type ParticipantFilterCriteriaType = {
  title: string;
  options: OptionsType[];
};
const participantFilterCriteria: ParticipantFilterCriteriaType[] = [
  {
    title: "Participant Type",
    options: ["Member", "Owner", "User", "Admin", "Organizer"],
  },

  {
    title: "Space",
    options: ["Work", "Provider", "Community", "Event"],
  },
  {
    title: "Membership",
    options: [],
  },
  {
    title: "Join Date",
    options: [],
  },
];

type ParticipantFilterCriteriaProps = {
  onClose?: () => void;
  isTagExist?: (tag: string) => boolean;
  addTag?: (tag: string) => void;
};

const ParticipantFilterCriteria = ({ onClose, isTagExist, addTag }: ParticipantFilterCriteriaProps) => {
  const [activeFilterOption, setActiveFilterOption] = useState<null | number>(null);
  return (
    <div className={styles.participantFilterCriteria}>
      <FilterHeader onClose={onClose} />

      {activeFilterOption !== null && (
        <SingleFilterCriteria
          {...participantFilterCriteria[activeFilterOption]}
          setActiveFilterOption={setActiveFilterOption}
          index={activeFilterOption}
          isExpandedByDefault
          isTagExist={isTagExist}
          addTag={addTag}
        />
      )}
      {activeFilterOption === null &&
        participantFilterCriteria?.map((filter, index) => {
          return (
            <SingleFilterCriteria
              key={filter.title}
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

type SingleFilterCriteriaProps = ParticipantFilterCriteriaType & {
  setActiveFilterOption: React.Dispatch<SetStateAction<number | null>>;
  index: number;
  isExpandedByDefault?: boolean;
  isTagExist?: (tag: string) => boolean;
  addTag?: (tag: string) => void;
};

const SingleFilterCriteria = (props: SingleFilterCriteriaProps) => {
  const { title, options, setActiveFilterOption, index, isExpandedByDefault = false, isTagExist, addTag } = props;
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
            <p className={styles.filterCriteriaSingleContainer__title}>{title}</p>
          </div>
        ) : (
          <div className={styles.filterCriteriaSingleContainer__content} onClick={() => toggleExpand(index)}>
            <p className={styles.filterCriteriaSingleContainer__title}>{title}</p>
            <FontAwesomeIcon icon={faChevronRight} className={styles.filterCriteriaSingleContainer__arrowIcon} />
          </div>
        )}
      </div>
      {isExpand && <FilterCriteriaOptions options={options} isTagExist={isTagExist} addTag={addTag} />}
    </div>
  );
};

type FilterCriteriaOptionsProps = {
  options: OptionsType[];
  isTagExist?: (tag: string) => boolean;
  addTag?: (tag: string) => void;
};

const FilterCriteriaOptions = ({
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
              onClick={() => addTag(option)}
              key={option}
              className={`${styles.filterCriteriaOptionsContainer__option} ${
                memoizedIsTagExist(option) ? styles.filterCriteriaOptionsContainer__option__active : ""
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
