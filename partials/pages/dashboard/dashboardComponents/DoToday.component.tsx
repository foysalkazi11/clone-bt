import React from "react";
import styles from "../dashboard.module.scss";
import AccordionGeneral from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import { faCalendarDay, faInfo } from "@fortawesome/pro-solid-svg-icons";
import { AccordionHeader } from "../Dashboard";
import { faEllipsisVertical, faTasks } from "@fortawesome/pro-light-svg-icons";
import { useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import CheckboxTwo from "@atomic/atoms/Forms/checkbox/CheckBoxTwo.component";

const DoToday = () => {
  return (
    <AccordionGeneral
      customHeader={(expanded, setExpanded) => (
        <AccordionHeader
          icon={faTasks}
          label="Do Today"
          expanded={expanded}
          setExpanded={setExpanded}
        />
      )}
      expandByDefault
    >
      <div className={styles.meetups__items}>
        <div className={"flex flex-col py-2"}>
          <TodoItem text="Meeting Schedule Update" />
          <TodoItem text="Enter meetup by passcode and flow" />
          <TodoItem text="Tenant/space invite email UI change" />
        </div>
      </div>
    </AccordionGeneral>
  );
};

export default DoToday;

const TodoItem = ({ text }: { text: string }) => {
  const [completed, setCompleted] = useState(false);

  return (
    <div
      className={`flex items-center justify-between p-2 transition-all duration-200 group text-[var(--foreground-light)] font-[14px] hover:text-primary
      ${completed ? "text-[#A9A7A7] line-through hover:text-[#A9A7A7]" : ""} `}
    >
      <div className="flex items-center gap-2">
        <CheckboxTwo
          // checked={completed}
          // onChange={setCompleted}
          className="cursor-pointer"
          label={<span className={`ml-2 text-[14px]`}>{text}</span>}
        />
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <IconButton icon={faInfo} variant="gray" size={20} />
        <IconButton icon={faEllipsisVertical} variant="outline" size={20} />
      </div>
    </div>
  );
};
