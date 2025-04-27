import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronDown, faChevronUp } from "@fortawesome/pro-regular-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

export type TOption = {
  value: string;
  label: React.JSX.Element | string;
};
interface SelectProps {
  label: string;
  name: string;
  options: TOption[];
  placeholder?: string;
}
const Select = (props: SelectProps) => {
  const { label, name, options, placeholder = "None" } = props;
  const [visible, setVisible] = useState(false);

  const { watch, setValue } = useFormContext();
  const value = watch(name);
  const getSelectedLabel = () => {
    const selected = options.find((option) => option.value === value);
    console.log({ selected, options, value });
    return selected ? selected.label : placeholder;
  };

  const onSelectOption = (value: any) => {
    setValue(name, value, { shouldDirty: true });
    setVisible(false);
  };
  return (
    <fieldset>
      <label className="block mb-1 ml-2 text-black text-base font-medium">
        {label}
      </label>
      <Tippy
        interactive
        className="w-full"
        placement="bottom-start"
        visible={visible}
        onClickOutside={() => setVisible(false)}
        content={<Options values={options} onChange={onSelectOption} />}
      >
        <button
          className={`group flex items-center justify-between gap-1 p-2 hover:bg-gray-100 rounded-md ${
            visible ? "bg-gray-100" : ""
          }`}
          onClick={() => setVisible(!visible)}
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
      <select className="overflow-hidden h-0 w-0 opacity-0"></select>
    </fieldset>
  );
};

export default Select;

interface OptionsProps {
  values: TOption[];
  onChange: (value: any) => void;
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
