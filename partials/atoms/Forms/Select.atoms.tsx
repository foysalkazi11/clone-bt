import React, {
  ReactNode,
  forwardRef,
  useState,
  useRef,
  useEffect,
} from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import Icon from "../Icon/Icon.component";
import { faChevronDown, faChevronUp } from "@fortawesome/pro-solid-svg-icons";
// import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/solid";

export type SelectOption = {
  value: string;
  label: string | ReactNode;
  disabled?: boolean;
};

export type CustomSelectProps = {
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  label?: string;
  error?: string;
  name?: string;
  id?: string;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;

  // Size customization props
  width?: string;
  height?: string;
  maxHeight?: string;
  optionsMaxHeight?: string;

  // Class customization
  className?: string;
  containerClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  optionsClassName?: string;
  optionClassName?: string;
};

export const CustomSelect = forwardRef<HTMLDivElement, CustomSelectProps>(
  (
    {
      options,
      value,
      onChange,
      onBlur,
      label,
      error,
      name,
      id,
      disabled = false,
      required = false,
      placeholder = "Select an option",

      // Size props with defaults
      width = "100%",
      height = "auto",
      maxHeight = "auto",
      optionsMaxHeight = "15rem",

      // Class props
      className = "",
      containerClassName = "",
      labelClassName = "",
      errorClassName = "",
      optionsClassName = "",
      optionClassName = "",
    },
    ref,
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedValue, setSelectedValue] = useState(value || "");
    const selectRef = useRef<HTMLDivElement>(null);

    // Forward the ref
    const combinedRef = (node: HTMLDivElement) => {
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
      (selectRef.current as HTMLDivElement | null) = node;
    };

    // Get selected option label
    const getSelectedLabel = () => {
      const selected = options.find((option) => option.value === selectedValue);
      return selected ? selected.label : placeholder;
    };

    // Handle outside click to close dropdown
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          selectRef.current &&
          !selectRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
          if (onBlur) onBlur();
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [onBlur]);

    // Update internal state when value prop changes
    useEffect(() => {
      if (value !== undefined) {
        setSelectedValue(value);
      }
    }, [value]);

    const handleOptionClick = (option: SelectOption) => {
      if (option.disabled) return;

      setSelectedValue(option.value);
      setIsOpen(false);

      if (onChange) {
        onChange(option.value);
      }
    };

    // Inline styles for dynamic sizing
    const containerStyle = {
      width,
    };

    const selectStyle = {
      width: "100%",
      height,
      maxHeight,
    };

    const optionsStyle = {
      maxHeight: optionsMaxHeight,
    };

    return (
      <div className={`${containerClassName}`} style={containerStyle}>
        {label && (
          <label
            htmlFor={id || name}
            className={`block mb-2 font-medium text-gray-700 ${labelClassName}`}
          >
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        <div
          ref={combinedRef}
          className={`
            relative border rounded-md bg-white cursor-pointer
            flex items-center justify-between
            transition-colors duration-150
            ${isOpen ? "border-blue-500 ring-2 ring-blue-100" : "border-gray-300"} 
            ${disabled ? "bg-gray-100 opacity-70 cursor-not-allowed" : "hover:border-gray-400"} 
            ${error ? "border-red-500" : ""}
            ${className}
          `}
          style={selectStyle}
          tabIndex={disabled ? -1 : 0}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              !disabled && setIsOpen(!isOpen);
            } else if (e.key === "Escape") {
              setIsOpen(false);
            }
          }}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-labelledby={id || name}
          id={id || name}
          data-testid={`custom-select-${name}`}
        >
          <div className="flex-1 truncate flex items-center gap-2">
            {getSelectedLabel()}
          </div>

          <div className="flex items-center text-gray-500 ml-1">
            {isOpen ? (
              <Icon icon={faChevronUp} size={10} color="black" />
            ) : (
              <Icon icon={faChevronDown} size={10} color="black" />
            )}
          </div>

          {isOpen && (
            <div
              className={`
                absolute top-full left-0 right-0 mt-1 overflow-y-auto w-full
                bg-white border border-gray-200 rounded-md shadow-lg z-10
                ${optionsClassName}
              `}
              style={optionsStyle}
              role="listbox"
              aria-labelledby={id || name}
            >
              {options.map((option) => (
                <div
                  key={option.value}
                  className={`
                    px-2 py-1 cursor-pointer flex items-center gap-2
                    ${
                      option.disabled
                        ? "opacity-50 cursor-not-allowed bg-gray-50"
                        : "hover:bg-gray-100"
                    }
                    ${
                      option.value === selectedValue
                        ? "bg-gray-200 font-medium"
                        : ""
                    }
                    ${optionClassName}
                  `}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOptionClick(option);
                  }}
                  role="option"
                  aria-selected={option.value === selectedValue}
                  aria-disabled={option.disabled}
                  data-value={option.value}
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}

          {/* Hidden native select for form submission */}
          <select
            name={name}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute opacity-0 w-0 h-0 overflow-hidden"
            value={selectedValue}
            onChange={() => {}}
            required={required}
            disabled={disabled}
          >
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {typeof option.label === "string" ? option.label : option.value}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <p className={`mt-1 text-sm text-red-600 ${errorClassName}`}>
            {error}
          </p>
        )}
      </div>
    );
  },
);

CustomSelect.displayName = "CustomSelect";
