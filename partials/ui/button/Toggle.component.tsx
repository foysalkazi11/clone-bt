import React from "react";
import { motion } from "framer-motion";

interface ToggleOptionProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  size: number;
  onClick: () => void;
}

const ToggleOption = (props: ToggleOptionProps) => {
  const { icon, label, size, isActive, onClick } = props;
  return (
    <button
      className={`flex items-center justify-center px-5 py-1.5 text-sm rounded-full flex-1 transition-colors duration-200 z-10 relative ${
        isActive
          ? "text-gray-800 font-medium"
          : "text-gray-500 hover:text-gray-700"
      }`}
      onClick={onClick}
      aria-pressed={isActive}
    >
      <div className="inline-flex items-center justify-center">
        <span
          className="flex items-center justify-center mr-2"
          style={{ width: `${size}px`, height: `${size}px` }}
        >
          {icon}
        </span>
        <span>{label}</span>
      </div>
    </button>
  );
};

interface ToggleProps {
  size: number;
  options: [
    { value: string; label: string; icon: React.ReactNode },
    { value: string; label: string; icon: React.ReactNode },
  ];
  activeOption: string;
  onChange: (value: string) => void;
}

function ToggleButton(props: ToggleProps) {
  const { options, activeOption, onChange } = props;

  // Calculate the active index for animation
  const activeIndex = options.findIndex(
    (option) => option.value === activeOption,
  );
  const leftPosition = activeIndex === 0 ? "2.5%" : "47.5%";

  return (
    <div className="inline-flex relative rounded-full bg-gray-100 p-0.5 w-auto">
      {/* Animated background for active option */}
      <motion.div
        className="absolute bg-white rounded-full shadow-sm"
        layoutId="activeBackground"
        initial={false}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        style={{
          width: "50%", // Assuming equal widths for options
          height: "85%",
          top: "7.5%",
        }}
        animate={{
          left: leftPosition,
        }}
      />

      {/* Render options with equal width */}
      {options.map((option) => (
        <ToggleOption
          key={option.value}
          icon={option.icon}
          label={option.label}
          size={props.size}
          isActive={activeOption === option.value}
          onClick={() => onChange(option.value)}
        />
      ))}
    </div>
  );
}

export default ToggleButton;
