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
  ref: any = null,
) => {
  // const ref = React.useRef<IntlTelInputRef>(null);
  return (
    <IntlTelInput
      // onChangeNumber={setNumber}
      // onChangeValidity={setIsValid}

      initOptions={{
        initialCountry: "ca",
        utilsScript:
          "../../../../../node_modules/intl-tel-input/build/js/utils.js",
        allowDropdown: true,
        strictMode: true,
        separateDialCode: true,
        formatOnDisplay: true,
        nationalMode: true,
        containerClass: styles.phoneNumberContainer,
        ...rest,
      }}
      ref={ref}
    />
  );
};

export default React.forwardRef(IntlTelInputField);
