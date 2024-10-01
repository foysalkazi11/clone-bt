import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { faTimes, faTrash } from "@fortawesome/pro-regular-svg-icons";

import styles from "./FormBuilder.module.scss";

import { TEvent, formDefault } from "../Form.schema";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const defaultOptions = [
  { id: "Short Textfield", value: "Short Textfield" },
  { id: "Long Textfield", value: "Long Textfield" },
  { id: "Dropdown", value: "Dropdown" },
];

const FormBuilder = ({ active }: { active: string }) => {
  const { control, register } = useFormContext<TEvent>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "forms",
  });

  return (
    <TabContent id="forms" value={active} className="ml-50 mr-50">
      <Dropdown
        label="Select Form fields"
        onChange={(e) => {
          append({ ...formDefault, type: e.target.value });
        }}
        options={defaultOptions}
      />
      <section className="mt-50">
        {fields.map((field, index) => (
          <fieldset key={field.id} className={styles.field}>
            <legend className={styles.field__legend}>
              <span>Type: </span>
              {field.type}
            </legend>
            <div className={styles.field__form}>
              <input
                className={styles.field__input}
                placeholder="Enter a name for the textfield"
                {...register(`forms.${index}.label` as `forms.0.label`)}
              />
              <Checkbox
                label="Required Field"
                name={`forms.${index}.required`}
              />
            </div>
            {field.type === "Dropdown" && <Options fieldIndex={index} />}
            <IconButton
              icon={faTrash}
              variant="white"
              className={styles.field__remove}
              size={30}
              iconSize={18}
              onClick={() => remove(index)}
            />
          </fieldset>
        ))}
      </section>
    </TabContent>
  );
};

const Options = ({ fieldIndex }: { fieldIndex: number }) => {
  const { control, register } = useFormContext<TEvent>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `forms.${fieldIndex}.options` as `forms.0.options`,
  });

  return (
    <div className={styles.field__options}>
      {fields.length > 0 ? (
        <ul>
          {fields.map((field, index) => (
            <li key={field.id}>
              <span>{index + 1}.</span>
              <input
                {...register(
                  `forms.${fieldIndex}.options.${index}.option` as `forms.0.label`,
                )}
              />
              <IconButton
                icon={faTimes}
                size={25}
                iconSize={15}
                className="ml-10"
                onClick={() => remove(index)}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <button onClick={() => append({ option: "" })}>Add More</button>
    </div>
  );
};

export default FormBuilder;
