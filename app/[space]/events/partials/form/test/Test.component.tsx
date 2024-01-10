import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

const Test = ({ active }: any) => {
  const { control } = useFormContext();
  const { fields } = useFieldArray({
    control,
    name: "forms",
  });

  return (
    <TabContent id="forms" value={active} className="ml-50 mr-50">
      <Dropdown label="Select Form fields" onChange={onAddField} />
      <section className="mt-50">
        {fields.map((field, index) => (
          <Textfield key={field.id} name={`forms.${index}.label`} />
        ))}
      </section>
    </TabContent>
  );
};

const Field = () => {
  return;
};

export default Test;
