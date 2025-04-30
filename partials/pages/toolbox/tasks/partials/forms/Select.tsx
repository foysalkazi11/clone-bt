import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronDown } from "@fortawesome/pro-regular-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";

export type TOption = {
  value: string;
  label: React.JSX.Element | string;
};

interface SelectProps {
  label?: string;
  name?: string;
  options: TOption[];
  placeholder?: string;
  value?: string;
  className?: string;
  onChange?: (value: string) => void;
}

const Select = (props: SelectProps) => {
  const {
    label,
    name = "",
    options,
    placeholder = "None",
    value: propValue,
    onChange: propOnChange,
    className = "p-2 rounded-md",
  } = props;
  const [visible, setVisible] = useState(false);
  const [localValue, setLocalValue] = useState("");

  // Check if we're inside a react-hook-form context
  const formContext = useFormContext();
  const isFormControlled = !!formContext;

  // Initialize the value based on form context or props
  useEffect(() => {
    if (!isFormControlled && propValue !== undefined) {
      setLocalValue(propValue);
    }
  }, [isFormControlled, propValue]);

  // Get the current value (either from form or props/local)
  const getValue = () => {
    if (isFormControlled) {
      return formContext.watch(name);
    }
    return propValue !== undefined ? propValue : localValue;
  };

  // Handle value changes
  const handleChange = (newValue: string) => {
    if (isFormControlled) {
      formContext.setValue(name, newValue, { shouldDirty: true });
    } else if (propOnChange) {
      propOnChange(newValue);
    } else {
      setLocalValue(newValue);
    }
    setVisible(false);
  };

  const getSelectedLabel = () => {
    const currentValue = getValue();
    const selected = options.find((option) => option.value === currentValue);
    return selected ? selected.label : placeholder;
  };

  return (
    <fieldset className="h-fit">
      {label && (
        <label className="block mb-1 ml-2 text-black text-base font-medium">
          {label}
        </label>
      )}
      <Tippy
        interactive
        className="w-full"
        placement="bottom-start"
        visible={visible}
        onClickOutside={() => setVisible(false)}
        content={<Options values={options} onChange={handleChange} />}
      >
        <button
          className={`${className} group flex items-center justify-between gap-1 hover:bg-gray-100  ${
            visible ? "bg-gray-100" : ""
          }`}
          onClick={() => setVisible(!visible)}
          type="button"
        >
          {getSelectedLabel()}

          <span
            className={`transition-transform duration-200 ml-2 opacity-0 group-hover:opacity-100 ${
              visible ? "rotate-180 opacity-100" : "rotate-0"
            }`}
          >
            <Icon icon={faChevronDown} />
          </span>
        </button>
      </Tippy>
      <select
        name={name}
        value={getValue()}
        className="overflow-hidde hidden h-0 w-0 opacity-0"
        onChange={(e) => handleChange(e.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {typeof option.label === "string" ? option.label : "Option"}
          </option>
        ))}
      </select>

      {/* Register with react-hook-form if in form context */}
      {isFormControlled && (
        <input type="hidden" {...formContext.register(name)} />
      )}
    </fieldset>
  );
};

export default Select;

interface OptionsProps {
  values: TOption[];
  onChange: (value: string) => void;
}

const Options = (props: OptionsProps) => {
  const { values, onChange } = props;
  return (
    <ul className="max-h-60 overflow-auto scrollbar bg-white w-full border p-2">
      {values.map(({ value, label }) => (
        <li
          key={value}
          className="h-10 flex items-center px-2 cursor-pointer w-full p-2 hover:bg-gray-100 rounded-md"
          onClick={() => onChange(value)}
        >
          {label}
        </li>
      ))}
    </ul>
  );
};
