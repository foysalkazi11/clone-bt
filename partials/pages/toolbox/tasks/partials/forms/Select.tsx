import Avatar from "@atomic/atoms/Avatar/Avatar.component";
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
  console.log({ name, value });
  const getSelectedLabel = () => {
    const selected = options.find((option) => option.value === value);
    console.log({ selected, options, value });
    return selected ? selected.label : placeholder;
  };

  const onSelectOption = (value: any) => {
    console.log(value);
    setValue(name, value, { shouldDirty: true });
    setVisible(false);
  };
  return (
    <fieldset>
      <label className="block mb-1 text-black text-base font-medium">
        {label}
      </label>
      <Tippy
        interactive
        className="w-full"
        placement="bottom-start"
        visible={visible}
        onClickOutside={() => setVisible(false)}
        content={<Options values={options} onChange={onSelectOption} />}
        popperOptions={{
          modifiers: [
            // {
            //   name: "offset",
            //   options: {
            //     offset: [0, 0], // [skid, distance]
            //   },
            // },
            {
              name: "matchWidth",
              enabled: true,
              phase: "beforeWrite",
              requires: ["computeStyles"],
              fn({ state }) {
                state.styles.popper.width = `${state.rects.reference.width}px`;
              },
            },
          ],
        }}
      >
        <button
          className={`flex items-center gap-1 w-full py-2 px-1 hover:bg-gray-100 rounded-md ${
            visible ? "bg-gray-100" : ""
          }`}
          onClick={() => setVisible(!visible)}
        >
          {getSelectedLabel()}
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
