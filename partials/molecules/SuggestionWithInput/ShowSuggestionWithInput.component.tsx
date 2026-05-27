import React, { useMemo, useState, ForwardedRef } from "react";
import styles from "./ShowSuggestionWithInput.module.scss";
import fuzzySearch from "utils/fuzzySearch";
import useDebounce from "hooks/useDebounce";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/pro-light-svg-icons";
import { FixedSizeList as List, FixedSizeListProps } from "react-window";
import { useIsMounted } from "hooks/interface/useIsMounted";

type Option = {
  label: string;
  value: string;
  [key: string]: any;
};

type ShowSuggestionProps = React.ComponentPropsWithRef<"div"> & {
  list?: Option[];
  handleClickList?: (value: Option) => void;
  placeholder?: string;
  closeSuggestionBox?: () => void;
  border?: "borderPrimary" | "borderSecondary";
  virtualized?: boolean;
};
const ShowSuggestion = (
  props: ShowSuggestionProps,
  ref: ForwardedRef<HTMLInputElement>,
) => {
  const {
    list = [],
    handleClickList = () => {},
    placeholder = "Search...",
    closeSuggestionBox = () => {},
    border = "borderSecondary",
    virtualized = false,
    ...rest
  } = props;
  const [input, setInput] = useState("");
  const inputDebounceValue = useDebounce(input, 300);
  const suggestionBoxRef = useHideOnClickOutside(closeSuggestionBox);
  const isMount = useIsMounted();

  const handleListClick = React.useCallback(
    (option: Option) => {
      handleClickList(option);
      closeSuggestionBox();
    },
    [handleClickList, closeSuggestionBox],
  );

  // const optionsList = useMemo(() => {

  //   let results: Option[] = [];
  //   list.filter((option) => {
  //     const selected = fuzzySearch(
  //       option?.value?.toLowerCase(),
  //       inputDebounceValue?.toLowerCase(),
  //     );
  //     if (selected !== "") results.push(option);
  //   });

  //   return results;
  // }, [inputDebounceValue, list]);

  // const optionsList = useMemo(() => {
  //   if (!isMount) return list || [];

  //   return list.filter((option) => {
  //     const searchField = option?.[option?.searchBy] || option?.value;
  //     return fuzzySearch(
  //       searchField?.toLowerCase(),
  //       inputDebounceValue?.toLowerCase(),
  //     );
  //   });
  // }, [inputDebounceValue]);

  const optionsList = useMemo(() => {
    if (!isMount) return list || [];

    return list.filter((option) => {
      const searchField = option?.[option?.searchBy] || option?.value;
      return searchField
        ?.toLowerCase()
        .includes(inputDebounceValue?.toLowerCase());
    });
  }, [inputDebounceValue, list]);

  return (
    <div className={styles.suggestionBox} ref={suggestionBoxRef} {...rest}>
      <GeneralTextFieldComponent
        inputWithIcon={true}
        type="text"
        name="searchList"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder}
        icon={<FontAwesomeIcon icon={faMagnifyingGlass} size="sm" />}
        ref={ref}
        border={border}
      />
      {virtualized ? (
        <VirtualizedList
          optionsList={optionsList}
          handleClickList={handleListClick}
        />
      ) : (
        <NormalList
          optionsList={optionsList}
          handleClickList={handleListClick}
          inputValue={inputDebounceValue}
        />
      )}
    </div>
  );
};

type ListPops = {
  optionsList?: Option[];
  handleClickList?: (value: Option) => void;
  inputValue?: string;
};

export const NormalList = ({
  optionsList = [],
  handleClickList = () => {},
  inputValue = "",
}: ListPops) => {
  return (
    <ul className={styles.suggestionBox__listContainer}>
      {optionsList?.map((option, index) => (
        <li
          className={`${styles.suggestionBox__list} ${option?.isSelected && styles["suggestionBox__list--active"]}`}
          key={option.value + index}
          onClick={() => handleClickList(option)}
          dangerouslySetInnerHTML={{
            __html: option?.label?.replace(inputValue, `<b>${inputValue}</b>`),
          }}
        />
      ))}
    </ul>
  );
};
type RowProps = {
  index: number;
  style: React.CSSProperties;
  optionsList?: Option[];
  handleClickList?: (value: Option) => void;
};
const Row = ({
  index,
  style,
  optionsList = [],
  handleClickList = () => {},
}: RowProps) => {
  const option = optionsList[index];
  return (
    <div
      className={`${styles.suggestionBox__list} ${option?.isSelected && styles["suggestionBox__list--active"]}`}
      style={style}
      onClick={() => handleClickList(option)}
    >
      {option.label}
    </div>
  );
};

// Type assertion for List using unknown
const CustomList = List as unknown as React.ComponentType<
  FixedSizeListProps<any>
>;

export const VirtualizedList = ({
  optionsList = [],
  handleClickList = () => {},
}: ListPops) => {
  return (
    <CustomList
      className={styles.suggestionBox__listContainer}
      height={150}
      width={"100%"}
      itemCount={optionsList.length}
      itemSize={35}
    >
      {({ index, style }) => (
        <Row
          index={index}
          style={style as React.CSSProperties}
          optionsList={optionsList}
          handleClickList={handleClickList}
        />
      )}
    </CustomList>
  );
};

export default React.forwardRef(ShowSuggestion);
