import React, { useEffect } from "react";
import styles from "./PhoneNumberWithCountryCodeTextfield.module.scss";
import countryCodeJson from "../../../../../data/countryCode.json";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCaretDown } from "@fortawesome/pro-solid-svg-icons";
import ShowSuggestion from "@atomic/molecules/Suggestion/ShowSuggestion.component";
import { FieldError, useFormContext } from "react-hook-form";

type TCountryCode = {
  label: string;
  value: string;
  [key: string]: string;
};

const countryCodeArrange: TCountryCode[] = countryCodeJson.countries.map(
  (counterCode) => {
    return {
      label: `${counterCode.emoji} ${counterCode.name}`,
      value: counterCode.phone,
      emoji: counterCode.emoji,
      name: counterCode.name,
      searchBy: "name",
    };
  },
);

type InputComponentProps = {
  label?: string;
  validationObj?: InputValidationObjType;
  variant?: "primary" | "secondary";
  classNameWrapper?: string;
  labelHtmlFor?: string;
  labelId?: string;
  handleSuggestionClick?: (value: TCountryCode) => void;
  countryCodeInputName?: string;
  phoneNumberInputName?: string;
};
const PhoneNumberWithCountryCodeTextfield = ({
  label = "",
  variant = "primary",
  classNameWrapper = "",
  labelHtmlFor = "",
  labelId = "",
  handleSuggestionClick = () => {},
  countryCodeInputName = "",
  phoneNumberInputName = "",
}: InputComponentProps) => {
  const [selectedCountryCode, setSelectedCountryCode] =
    React.useState<TCountryCode>(() => countryCodeArrange[0]);
  const [showCountryCodeSuggestionsBox, setShowCountryCodeSuggestionsBox] =
    React.useState(false);

  const formContext = useFormContext();
  let registerPhoneNumber: any = () => {};
  if (formContext && phoneNumberInputName) {
    registerPhoneNumber = formContext.register;
  }
  let registerCountryCode: any = () => {};
  if (formContext && countryCodeInputName) {
    registerCountryCode = formContext.register;
  }

  const countryCodeWatch = formContext.watch(countryCodeInputName);

  const error =
    (formContext?.formState?.errors[phoneNumberInputName] as FieldError) ||
    (formContext?.formState?.errors[countryCodeInputName] as FieldError);

  const inputWrapperProps = {
    label,
    variant,
    classNameWrapper,
    labelHtmlFor,
    labelId,
  };

  const handleSelectCounterCode = (value: TCountryCode) => {
    // setSelectedCountryCode(value);
    setShowCountryCodeSuggestionsBox(false);
    handleSuggestionClick(value);
  };

  const toggleShowCountryCodeSuggestionsBox = () => {
    setShowCountryCodeSuggestionsBox((pre) => !pre);
  };

  useEffect(() => {
    if (countryCodeWatch) {
      const findCountryCode = countryCodeArrange.find(
        (item) => item.value === countryCodeWatch,
      );
      if (findCountryCode) {
        setSelectedCountryCode(findCountryCode);
      }
    }
  }, [countryCodeWatch]);

  return (
    <InputWrapper {...inputWrapperProps}>
      <div
        className={styles.phoneNumberContainer__countryFlag}
        onClick={toggleShowCountryCodeSuggestionsBox}
      >
        <span>{selectedCountryCode?.emoji}</span>
        <Icon icon={faCaretDown} />
      </div>
      {/* <p className={styles.phoneNumberContainer__countryCode}>
        {selectedCountryCode?.value}
      </p> */}
      <input
        className={styles.phoneNumberContainer__counterCodeInput}
        type="text"
        defaultValue={selectedCountryCode?.value}
        onClick={() => toggleShowCountryCodeSuggestionsBox}
        readOnly
        {...registerCountryCode(countryCodeInputName)}
      />

      <input
        className={styles.phoneNumberContainer__input}
        type="text"
        {...registerPhoneNumber(phoneNumberInputName)}
      />
      {showCountryCodeSuggestionsBox ? (
        <ShowSuggestion
          list={countryCodeArrange}
          handleClickList={handleSelectCounterCode}
          placeholder="Search Country Code"
          closeSuggestionBox={() => setShowCountryCodeSuggestionsBox(false)}
          // ref={timezoneRef}
          virtualized
          style={{
            top: "4.5rem",
            position: "absolute",
            //   display: showCountryCodeSuggestionsBox ? "block" : "none",
          }}
        />
      ) : null}

      {error && (
        <p className={`${styles.phoneNumberContainer__errorMessage}`}>
          {error?.message}
        </p>
      )}
    </InputWrapper>
  );
};

type InputWrapperProps = {
  label?: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
  classNameWrapper?: string;
  labelHtmlFor?: string;
  labelId?: string;
};

export const InputWrapper = ({
  label = "",
  variant = "primary",
  children,
  classNameWrapper = "",
  labelHtmlFor = "",
  labelId = "",
}: InputWrapperProps) => {
  return (
    <div
      id={labelId}
      className={`${styles.phoneNumberContainer} ${styles[`phoneNumberContainer__${variant}`]} ${classNameWrapper}`}
    >
      <label htmlFor={labelHtmlFor}>{label}</label>
      {children}
    </div>
  );
};

export default PhoneNumberWithCountryCodeTextfield;
