import React, { useMemo, useState, ForwardedRef } from "react";
import styles from "./ShowSuggestion.module.scss";
import fuzzySearch from "utils/fuzzySearch";
import useDebounce from "hooks/useDebounce";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/pro-light-svg-icons";

type Option = { label: string; value: string; [key: string]: string };

type ShowSuggestionProps = React.ComponentPropsWithRef<"div"> & {
  list?: Option[];
  handleClickList?: (value: Option) => void;
  placeholder?: string;
  closeSuggestionBox?: () => void;
  border?: "borderPrimary" | "borderSecondary";
};
const ShowSuggestion = (
  {
    list = [],
    handleClickList = () => {},
    placeholder = "Search...",
    closeSuggestionBox = () => {},
    border = "borderSecondary",
    ...rest
  }: ShowSuggestionProps,
  ref = null as ForwardedRef<HTMLInputElement>,
) => {
  const [input, setInput] = useState("");
  const inputDebounceValue = useDebounce(input, 300);
  const suggestionBoxRef = useHideOnClickOutside(closeSuggestionBox);

  const optionsList = useMemo(() => {
    let results: Option[] = [];
    list.filter((option) => {
      const selected = fuzzySearch(option?.value?.toLowerCase(), inputDebounceValue?.toLowerCase());
      if (selected !== "") results.push(option);
    });

    return results;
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
      <ul>
        {optionsList?.map((option, index) => (
          <li
            key={option.value + index}
            onClick={() => {
              handleClickList(option);
              closeSuggestionBox();
            }}
            dangerouslySetInnerHTML={{
              __html: option?.label?.replace(inputDebounceValue, `<b>${inputDebounceValue}</b>`),
            }}
          />
        ))}
      </ul>
    </div>
  );
};

export default React.forwardRef(ShowSuggestion);
