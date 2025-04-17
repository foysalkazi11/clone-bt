import React from "react";

interface CheckboxProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  checkedBg?: string;
}

const CheckboxTwo: React.FC<CheckboxProps> = ({
  checked,
  onChange = () => {},
  label,
  className = "",
  disabled = false,
  checkedBg = "#A9A7A7",
}) => {
  return (
    <label className={`flex items-center cursor-pointer relative ${className}`}>
      <input
        type="checkbox"
        className={`peer appearance-none w-5 h-5 border border-[#A9A7A7] rounded cursor-pointer checked:bg-[#A9A7A7] checked:border-transparent focus:outline-none disabled:cursor-not-allowed disabled:opacity-50`}
        // style={{
        //   borderColor: checkedBg,
        //   backgroundColor: checked ? checkedBg : "transparent",
        // }}
        // checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
      />
      <span className="absolute left-1 top-1 w-3 h-3 hidden peer-checked:block">
        <svg
          className="fill-current text-white"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 448 512"
        >
          <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
        </svg>
      </span>
      {label && label}
    </label>
  );
};

export default CheckboxTwo;
