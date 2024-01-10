import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import React from "react";
import { useFieldArray, useFormContext } from "react-hook-form";

const Test = ({ active }: any) => {
  const { control } = useFormContext();
  const { fields } = useFieldArray({
    control,
    name: "tickets",
  });

  return (
    <TabContent id="tickets" value={active} className="ml-50 mr-50">
      <h1>List</h1>
      <h2>Form</h2>
    </TabContent>
  );
};

export default Test;
