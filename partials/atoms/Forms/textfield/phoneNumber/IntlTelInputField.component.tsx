import IntlTelInput, {
  IntlTelInputRef,
  intlTelInput,
} from "intl-tel-input/react";

import styles from "./IntlTelInputField.module.scss";
import React from "react";

type IntlTelInputFieldProps = typeof IntlTelInput.propTypes & {
  setNumber?: (number: string) => void;
  setIsValid?: (isValid: boolean) => void;
};

const IntlTelInputField = (
  {
    setIsValid = (isValid: boolean) => {},
    setNumber = (number: string) => {},
    ...rest
  }: IntlTelInputFieldProps,
  inputRef: any = null,
) => {
  // const ref = React.useRef<IntlTelInputRef>(null);
  return (
    <IntlTelInput
      onChangeNumber={setNumber}
      onChangeValidity={setIsValid}
      initOptions={{
        initialCountry: "ca",
        utilsScript: "path/to/utils.js",
        allowDropdown: true,
        strictMode: true,
        separateDialCode: true,
        formatOnDisplay: true,
        nationalMode: true,
        containerClass: styles.phoneNumberContainer,
        ...rest,
      }}
      ref={inputRef}
    />
  );
};

export default React.forwardRef(IntlTelInputField);
