import { faTimes, faTrash } from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment, useState } from "react";

import { ACTIONS, IForms } from "../Form.component";
import styles from "./FormBuilder.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";

interface FormBuilderProps {
  active: string;
  forms: IForms[];
  dispatch: any;
}
const FormBuilder = ({ active, forms, dispatch }: FormBuilderProps) => {
  const onAddField = (e) => {
    dispatch({ key: ACTIONS.ADD_FIELD, payload: { type: e.target.value } });
  };

  const onChangeField = (formId, value) => {
    dispatch({ key: ACTIONS.MODIFY_FIELD, payload: { formId, value } });
  };

  const onRequireField = (formId, checked) => {
    dispatch({ key: ACTIONS.MODIFY_REQUIRED, payload: { formId, checked } });
  };

  const onDeleteField = (formId) => {
    dispatch({ key: ACTIONS.REMOVE_FIELD, payload: { formId } });
  };

  const onAddOptions = (formId) => {
    dispatch({ key: ACTIONS.ADD_OPTION, payload: { formId } });
  };

  const onChangeOptions = (formId, optionIdx, value) => {
    dispatch({ key: ACTIONS.MODIFY_OPTION, payload: { formId, optionIdx, value } });
  };

  const onDeleteOptions = (formId, optionIdx, value) => {
    dispatch({ key: ACTIONS.REMOVE_OPTION, payload: { formId, optionIdx, value } });
  };

  console.log(forms);
  return (
    <TabContent id="forms" value={active}>
      <Dropdown label="Select Form fields" onChange={onAddField} />
      <section className="mt-50">
        {forms.map((form) => (
          <fieldset key={form.id} className={styles.field}>
            <legend className={styles.field__legend}>
              <span>Type: </span>
              {form.type}
            </legend>
            <div className={styles.field__form}>
              <input
                value={form.label}
                onChange={(e) => onChangeField(form.id, e.target.value)}
                className={styles.field__input}
                placeholder="Enter a name for the textfield"
              />
              <Checkbox
                label="Required Field"
                checked={form.required}
                onChange={(e) => onRequireField(form.id, e.target.checked)}
              />
            </div>
            {form.type === "Dropdown" && (
              <div className={styles.field__options}>
                {form.options.length > 0 ? (
                  <ul>
                    {form.options.map((option, index) => (
                      <Option
                        key={index}
                        formId={form.id}
                        option={option}
                        index={index}
                        onSave={onChangeOptions}
                        onDelete={onDeleteOptions}
                      />
                    ))}
                  </ul>
                ) : null}
                <button onClick={() => onAddOptions(form.id)}>Add More</button>
              </div>
            )}
            <IconButton
              icon={faTrash}
              variant="white"
              className={styles.field__remove}
              size={30}
              iconSize={18}
              onClick={() => onDeleteField(form.id)}
            />
          </fieldset>
        ))}
      </section>
    </TabContent>
  );
};

const Option = ({ option, formId, index, onSave, onDelete }) => {
  const [value, setValue] = useState(option);
  return (
    <li>
      <span>{index + 1}.</span>
      <input value={value} onChange={(e) => setValue(e.target.value)} onBlur={() => onSave(formId, index, value)} />
      <IconButton
        icon={faTimes}
        size={25}
        iconSize={15}
        className="ml-10"
        onClick={() => onDelete(formId, index, value)}
      />
    </li>
  );
};

export default FormBuilder;
