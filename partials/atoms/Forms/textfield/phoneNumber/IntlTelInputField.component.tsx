// import IntlTelInput, {
//   IntlTelInputRef,
//   intlTelInput,
// } from "intl-tel-input/react";
import IntlTelInput from "intl-tel-input/reactWithUtils";
import "intl-tel-input/styles";

import styles from "./IntlTelInputField.module.scss";
import React from "react";

type IntlTelInputFieldProps = typeof IntlTelInput.propTypes & {
  setNumber?: (number: string) => void;
  setIsValid?: (isValid: boolean) => void;
  label?: string;
  htmlForLabel?: string;
};

const IntlTelInputField = (
  props: IntlTelInputFieldProps,
  ref: React.ForwardedRef<any>,
) => {
  const {
    setIsValid = (isValid: boolean) => {},
    setNumber = (number: string) => {},
    label = "Phone Number",
    htmlForLabel = "phoneNumber",
    ...rest
  } = props;
  // const ref = React.useRef<IntlTelInputRef>(null);
  return (
    <div id={htmlForLabel} className={styles.labelContainer}>
      <IntlTelInput
        // onChangeNumber={setNumber}
        // onChangeValidity={setIsValid}
        initOptions={{
          initialCountry: "ca",
          // utilsScript:
          //   "../../../../../node_modules/intl-tel-input/build/js/utils.js",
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

      <label htmlFor={htmlForLabel}>{label}</label>
    </div>
  );
};

export default React.forwardRef(IntlTelInputField);
