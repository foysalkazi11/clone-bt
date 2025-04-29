import React from "react";
import { DateRange, PresetOption } from "./types";
import { getPresetRange } from "./utils";

interface QuickSelectionsProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  currentPreset: PresetOption;
  onPresetChange: (preset: PresetOption) => void;
}

export const QuickSelections: React.FC<QuickSelectionsProps> = ({
  value,
  onChange,
  currentPreset,
  onPresetChange,
}) => {
  const handlePresetClick = (preset: PresetOption) => {
    if (preset === "custom") {
      onPresetChange("custom");
      return;
    }

    const range = getPresetRange(preset);
    onChange({
      startDate: range.startDate,
      endDate: range.endDate,
    });

    onPresetChange(preset);
  };

  const getButtonClass = (preset: PresetOption) => {
    const baseClass =
      "w-full text-left px-4 py-2 rounded-md transition-colors duration-200";

    if (preset === currentPreset) {
      return `${baseClass} bg-blue-500 text-white`;
    }

    return `${baseClass} text-blue-500 hover:bg-blue-50`;
  };

  return (
    <div className="w-full space-y-2 pr-3 border-r border-gray-200">
      <button
        className={getButtonClass("current-week")}
        onClick={() => handlePresetClick("current-week")}
      >
        Current week
      </button>

      <button
        className={getButtonClass("last-7-days")}
        onClick={() => handlePresetClick("last-7-days")}
      >
        Last 7 days
      </button>

      <button
        className={getButtonClass("current-month")}
        onClick={() => handlePresetClick("current-month")}
      >
        Current month
      </button>

      <button
        className={getButtonClass("last-3-months")}
        onClick={() => handlePresetClick("last-3-months")}
      >
        Last 3 months
      </button>

      <button
        className={getButtonClass("custom")}
        onClick={() => handlePresetClick("custom")}
      >
        Custom
      </button>
    </div>
  );
};
