import React, { useEffect } from "react";
import styles from "./PhoneNumberWithCountryCodeTextfield.module.scss";
import countryCodeJson from "../../../../../data/countryCode.json";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCaretDown } from "@fortawesome/pro-solid-svg-icons";
import ShowSuggestion from "@atomic/molecules/SuggestionWithInput/ShowSuggestionWithInput.component";
import { FieldError, useFormContext } from "react-hook-form";
import BottomDrawer from "@atomic/molecules/BottomDrawer/BottomDrawer.component";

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
  isMobile?: boolean;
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
  isMobile = false,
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

  const errorPhoneNumber = formContext?.formState?.errors[
    phoneNumberInputName
  ] as FieldError;
  const errorCountryCode = formContext?.formState?.errors[
    countryCodeInputName
  ] as FieldError;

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

  const onClose = () => setShowCountryCodeSuggestionsBox(false);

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
      {showCountryCodeSuggestionsBox && !isMobile ? (
        <ShowSuggestion
          list={countryCodeArrange}
          handleClickList={handleSelectCounterCode}
          placeholder="Search Country Code"
          closeSuggestionBox={onClose}
          // ref={timezoneRef}
          virtualized
          style={{
            top: "2.8125rem",
            position: "absolute",
          }}
        />
      ) : null}
      {showCountryCodeSuggestionsBox && isMobile ? (
        <BottomDrawer
          open={showCountryCodeSuggestionsBox}
          onClose={onClose}
          onRelease={onClose}
        >
          <ShowSuggestion
            list={countryCodeArrange}
            handleClickList={handleSelectCounterCode}
            placeholder="Search Country Code"
            closeSuggestionBox={onClose}
            // ref={timezoneRef}
            virtualized
          />
        </BottomDrawer>
      ) : null}

      {errorPhoneNumber || errorCountryCode ? (
        <p className={`${styles.phoneNumberContainer__errorMessage}`}>
          {errorPhoneNumber?.message || errorCountryCode?.message}
        </p>
      ) : null}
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
