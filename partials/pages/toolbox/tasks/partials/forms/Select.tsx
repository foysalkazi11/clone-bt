import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronDown, faXmark } from "@fortawesome/pro-regular-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";

export type TOption = {
  value: string;
  label: React.JSX.Element | string;
};

// Base props shared between both modes
interface BaseSelectProps {
  label?: string;
  name?: string;
  options?: TOption[];
  placeholder?: string;
  className?: string;
  /** Maximum number of selected items to display before showing "+X more" */
  maxDisplayItems?: number;
}

// Props for single select mode
interface SingleSelectProps extends BaseSelectProps {
  multiple?: false;
  value?: string;
  onChange?: (value: string) => void;
  values?: never;
  onChangeMultiple?: never;
}

// Props for multi-select mode
interface MultiSelectProps extends BaseSelectProps {
  multiple: true;
  values?: string[];
  onChangeMultiple?: (values: string[]) => void;
  value?: never;
  onChange?: never;
}

// Union type for all possible prop combinations
export type SelectProps = SingleSelectProps | MultiSelectProps;

const Select = (props: SelectProps) => {
  const {
    label,
    name = "",
    options = [],
    placeholder = "None",
    className = "p-2 rounded-md",
    maxDisplayItems = 2,
    multiple = false,
  } = props;

  // TypeScript type narrowing
  const propValue = !multiple ? props.value : undefined;
  const propValues = multiple ? props.values : undefined;
  const propOnChange = !multiple ? props.onChange : undefined;
  const propOnChangeMultiple = multiple ? props.onChangeMultiple : undefined;

  const [visible, setVisible] = useState(false);
  const [localValue, setLocalValue] = useState("");
  const [localValues, setLocalValues] = useState<string[]>([]);

  // Check if we're inside a react-hook-form context
  const formContext = useFormContext();
  const isFormControlled = !!formContext;

  // Initialize the value based on form context or props
  useEffect(() => {
    if (!isFormControlled) {
      if (!multiple && propValue !== undefined) {
        setLocalValue(propValue);
      } else if (multiple && propValues !== undefined) {
        setLocalValues([...propValues]);
      }
    }
  }, [isFormControlled, propValue, propValues, multiple]);

  // Reset local values when switching between single and multi-select modes
  useEffect(() => {
    if (!isFormControlled) {
      if (multiple) {
        setLocalValue("");
        if (propValues === undefined) {
          setLocalValues([]);
        }
      } else {
        setLocalValues([]);
      }
    }
  }, [multiple, isFormControlled, propValues]);

  // Get the current value (either from form or props/local)
  const getValue = () => {
    if (isFormControlled) {
      return formContext.watch(name);
    }
    return propValue !== undefined ? propValue : localValue;
  };

  // Get the current values for multi-select
  const getValues = () => {
    if (isFormControlled) {
      return formContext.watch(name) || [];
    }
    return propValues !== undefined ? propValues : localValues;
  };

  // Handle value changes for single select
  const handleChange = (newValue: string) => {
    if (isFormControlled) {
      formContext.setValue(name, newValue, { shouldDirty: true });
    } else if (propOnChange) {
      propOnChange(newValue);
    } else {
      setLocalValue(newValue);
    }

    if (!multiple) {
      setVisible(false);
    }
  };

  // Handle value changes for multi-select
  const handleMultiChange = (newValue: string) => {
    const currentValues = getValues();
    let updatedValues: string[];

    if (currentValues.includes(newValue)) {
      updatedValues = currentValues.filter((val: any) => val !== newValue);
    } else {
      updatedValues = [...currentValues, newValue];
    }

    if (isFormControlled) {
      formContext.setValue(name, updatedValues, { shouldDirty: true });
    } else if (propOnChangeMultiple) {
      propOnChangeMultiple(updatedValues);
    } else {
      setLocalValues(updatedValues);
    }
  };

  // Remove a selected value (for multi-select)
  const removeValue = (valueToRemove: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent dropdown from toggling

    const currentValues = getValues();
    const updatedValues = currentValues.filter(
      (val: any) => val !== valueToRemove,
    );

    if (isFormControlled) {
      formContext.setValue(name, updatedValues, { shouldDirty: true });
    } else if (propOnChangeMultiple) {
      propOnChangeMultiple(updatedValues);
    } else {
      setLocalValues(updatedValues);
    }
  };

  const getSelectedLabel = () => {
    const currentValue = getValue();
    const selected = options.find((option) => option.value === currentValue);
    return selected ? selected.label : placeholder;
  };

  const getSelectedLabels = () => {
    const currentValues = getValues();

    if (!currentValues || currentValues.length === 0) {
      return <span className="text-gray-400">{placeholder}</span>;
    }

    const selectedOptions = options.filter((option) =>
      currentValues.includes(option.value),
    );

    // Display a limited number of items with a count
    if (selectedOptions.length > maxDisplayItems) {
      return (
        <div className="flex flex-wrap items-center gap-1">
          {selectedOptions
            .slice(0, maxDisplayItems)
            .map((option) => option.label)}
          <span className="text-sm rounded-full text-fg-dark font-semibold">
            +{selectedOptions.length - maxDisplayItems}
          </span>
        </div>
      );
    }

    // Display all selected items
    return (
      <div className="flex flex-wrap gap-1">
        {selectedOptions.map((option) => option.label)}
      </div>
    );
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
        content={
          <Options
            values={options}
            onChange={multiple ? handleMultiChange : handleChange}
            selectedValues={multiple ? getValues() : [getValue()]}
            multiple={multiple}
          />
        }
      >
        <button
          className={`${className} group flex items-center justify-between gap-1 hover:bg-gray-100 min-h-10 ${
            visible ? "bg-gray-100" : ""
          }`}
          onClick={() => setVisible(!visible)}
          type="button"
        >
          <div className="flex-grow text-left overflow-hidden">
            {multiple ? getSelectedLabels() : getSelectedLabel()}
          </div>

          <span
            className={`transition-transform duration-200 ml-2 opacity-0 group-hover:opacity-100 ${
              visible ? "rotate-180 opacity-100" : "rotate-0"
            }`}
          >
            <Icon icon={faChevronDown} />
          </span>
        </button>
      </Tippy>

      {/* Hidden select for form submission */}
      {!multiple ? (
        <select
          name={name}
          value={getValue()}
          className="overflow-hidden hidden h-0 w-0 opacity-0"
          onChange={(e) => handleChange(e.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {typeof option.label === "string" ? option.label : "Option"}
            </option>
          ))}
        </select>
      ) : (
        <select
          name={name}
          multiple
          value={getValues()}
          className="overflow-hidden hidden h-0 w-0 opacity-0"
          onChange={() => {}}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {typeof option.label === "string" ? option.label : "Option"}
            </option>
          ))}
        </select>
      )}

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
  selectedValues: string[];
  multiple: boolean;
}

const Options = (props: OptionsProps) => {
  const { values, onChange, selectedValues = [], multiple } = props;

  return (
    <ul className="max-h-60 min-w-40 overflow-auto scrollbar bg-white w-full border p-2">
      {values.map(({ value, label }) => {
        const isSelected = selectedValues.includes(value);

        return (
          <li
            key={value}
            className={`h-10 flex items-center px-2 cursor-pointer w-full p-2 rounded-md ${
              isSelected ? "text-primary" : "hover:bg-gray-100"
            }`}
            onClick={() => onChange(value)}
          >
            {label}
          </li>
        );
      })}
    </ul>
  );
};
