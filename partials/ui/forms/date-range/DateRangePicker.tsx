import React, { useState, useRef, useEffect } from "react";
import { Calendar } from "./Calendar";
import { QuickSelections } from "./QuickSelections";
import { DateRange, DateRangePickerProps, PresetOption } from "./types";
import { formatDate, getPresetRange } from "./utils";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCalendar, faTimes } from "@fortawesome/pro-regular-svg-icons";

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  defaultValue,
  onChange,
  minDate,
  maxDate,
  className = "",
  disabled = false,
  showPresets = true,
  dateFormat = "MM/dd/yyyy",
  placeholder = "Select date range",
  initiallyOpen = false,
}) => {
  // State for controlled or uncontrolled component
  const [internalValue, setInternalValue] = useState<DateRange>(
    defaultValue || { startDate: null, endDate: null },
  );

  // Dropdown state
  const [isOpen, setIsOpen] = useState<boolean>(initiallyOpen);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Current preset
  const [currentPreset, setCurrentPreset] = useState<PresetOption>("custom");

  // Use either controlled or uncontrolled value
  const dateRange = value !== undefined ? value : internalValue;

  // Handle outside clicks to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Handle internal value changes
  const handleChange = (newRange: DateRange) => {
    if (onChange) {
      onChange(newRange);
    }

    if (value === undefined) {
      setInternalValue(newRange);
    }
  };

  // Handle preset changes
  const handlePresetChange = (preset: PresetOption) => {
    setCurrentPreset(preset);
  };

  // Display text for the selected range
  const getDisplayText = (): string => {
    if (!dateRange.startDate) {
      return placeholder;
    }

    if (!dateRange.endDate) {
      return formatDate(dateRange.startDate, dateFormat);
    }

    return `${formatDate(dateRange.startDate, dateFormat)} - ${formatDate(dateRange.endDate, dateFormat)}`;
  };

  // Clear selection
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleChange({ startDate: null, endDate: null });
    setCurrentPreset("custom");
  };

  // Toggle dropdown
  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  };

  return (
    <div className={` inline-block ${className}`} ref={dropdownRef}>
      {/* Input field */}
      <div
        className={`
          flex items-center justify-between w-full py-2 px-4 rounded-full 
           cursor-pointer transition-all duration-200 bg-gray-100
          ${disabled ? "opacity-60 cursor-not-allowed" : "hover:border-secondary"}
          ${isOpen ? "border-secondary ring-1 ring-secondary" : ""}
        `}
        onClick={toggleDropdown}
      >
        <div className="flex items-center">
          {/* <Icon icon={faCalendar} size={18} className="text-gray-500 mr-2" /> */}
          <span
            className={`
            ${!dateRange.startDate ? "text-gray-400" : "text-gray-800"}
          `}
          >
            {getDisplayText()}
          </span>
        </div>

        {/* {(dateRange.startDate || dateRange.endDate) && (
          <button
            onClick={handleClear}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Clear selection"
          >
            <Icon icon={faTimes} size={16} className="text-gray-500" />
          </button>
        )} */}
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute mt-2 bg-white rounded-lg shadow-lg border border-gray-200 animate-fadeIn w-full z-[100]">
          <div className="flex p-4">
            {/* Quick selections */}
            {showPresets && (
              <div className="w-1/3">
                <QuickSelections
                  value={dateRange}
                  onChange={handleChange}
                  currentPreset={currentPreset}
                  onPresetChange={handlePresetChange}
                />
              </div>
            )}

            {/* Calendar */}
            <div className={showPresets ? "w-2/3" : "w-full"}>
              <Calendar
                value={dateRange}
                onChange={handleChange}
                minDate={minDate}
                maxDate={maxDate}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
