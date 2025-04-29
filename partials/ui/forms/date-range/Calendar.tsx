import React, { useState, useEffect } from "react";
import {
  getDaysInMonth,
  getPreviousMonthDays,
  getNextMonthDays,
  isSameDay,
  isDateInRange,
  getTodayStart,
  getMonthName,
} from "./utils";
import { DateRange } from "./types";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/pro-regular-svg-icons";

interface CalendarProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  minDate?: Date;
  maxDate?: Date;
}

export const Calendar: React.FC<CalendarProps> = ({
  value,
  onChange,
  minDate,
  maxDate,
}) => {
  const [currentMonth, setCurrentMonth] = useState<number>(
    new Date().getMonth(),
  );
  const [currentYear, setCurrentYear] = useState<number>(
    new Date().getFullYear(),
  );
  const [selectionState, setSelectionState] = useState<"start" | "end">(
    "start",
  );

  const today = getTodayStart();

  // Reset selection state if value changes externally
  useEffect(() => {
    if (!value.startDate && !value.endDate) {
      setSelectionState("start");
    } else if (value.startDate && !value.endDate) {
      setSelectionState("end");
    }
  }, [value]);

  // Handle month navigation
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  // Generate calendar days
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const previousMonthDays = getPreviousMonthDays(currentYear, currentMonth);
  const nextMonthDays = getNextMonthDays(currentYear, currentMonth);
  const allDays = [...previousMonthDays, ...daysInMonth, ...nextMonthDays];

  // Handle date selection
  const handleDateClick = (date: Date) => {
    // Check if date is in allowed range
    if ((minDate && date < minDate) || (maxDate && date > maxDate)) {
      return;
    }

    if (selectionState === "start") {
      // Start a new selection
      onChange({ startDate: date, endDate: null });
      setSelectionState("end");
    } else {
      // Complete the selection
      // Ensure end date is not before start date
      if (value.startDate && date < value.startDate) {
        onChange({ startDate: date, endDate: value.startDate });
      } else {
        onChange({ ...value, endDate: date });
      }
      setSelectionState("start");
    }
  };

  // Class names for different states
  const getDayClassNames = (date: Date): string => {
    const isToday = isSameDay(date, today);
    const isPreviousMonth =
      date.getMonth() < currentMonth ||
      (date.getMonth() === 11 && currentMonth === 0);
    const isNextMonth =
      date.getMonth() > currentMonth ||
      (date.getMonth() === 0 && currentMonth === 11);
    const isOutsideAllowedRange =
      (minDate && date < minDate) || (maxDate && date > maxDate);

    let classes =
      "w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 text-sm";

    // Basic styling
    if (isPreviousMonth || isNextMonth) {
      classes += " text-gray-300";
    } else {
      classes += " text-gray-800";
    }

    // Highlight today
    if (isToday) {
      classes += " border border-blue-400";
    }

    // Selection state
    if (value.startDate && isSameDay(date, value.startDate)) {
      classes += " bg-blue-500 text-white hover:bg-blue-600";
    } else if (value.endDate && isSameDay(date, value.endDate)) {
      classes += " bg-blue-500 text-white hover:bg-blue-600";
    } else if (
      value.startDate &&
      value.endDate &&
      isDateInRange(date, value.startDate, value.endDate)
    ) {
      classes += " bg-blue-100 hover:bg-blue-200";
    } else if (!isOutsideAllowedRange) {
      classes += " hover:bg-gray-100";
    }

    // Disabled state
    if (isOutsideAllowedRange) {
      classes += " text-gray-300 cursor-not-allowed";
    } else {
      classes += " cursor-pointer";
    }

    return classes;
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-md">
      {/* Calendar header with month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goToPreviousMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Previous month"
        >
          <Icon icon={faChevronLeft} size={20} className="text-gray-600" />
        </button>

        <h2 className="text-lg font-medium text-gray-800">
          {getMonthName(currentMonth)} {currentYear}
        </h2>

        <button
          onClick={goToNextMonth}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Next month"
        >
          <Icon icon={faChevronRight} size={20} className="text-gray-600" />
        </button>
      </div>
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center text-gray-500 text-sm py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {allDays.map((date, index) => (
          <button
            key={`${date.toISOString()}-${index}`}
            onClick={() => handleDateClick(date)}
            className={getDayClassNames(date)}
            disabled={
              (minDate && date < minDate) || (maxDate && date > maxDate)
            }
          >
            {date.getDate()}
          </button>
        ))}
      </div>
    </div>
  );
};
