import React from "react";
import styles from "../dashboard.module.scss";
import AccordionGeneral from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import { faCalendarDay, faInfo } from "@fortawesome/pro-solid-svg-icons";
import { AccordionHeader } from "../Dashboard";
import { faEllipsisVertical, faTasks } from "@fortawesome/pro-light-svg-icons";
import { useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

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
        <label className="flex items-center cursor-pointer relative">
          <input
            type="checkbox"
            className="peer appearance-none w-5 h-5 border border-[#A9A7A7] rounded cursor-pointer checked:bg-[#A9A7A7] checked:border-transparent focus:outline-none"
            checked={completed}
            onChange={() => setCompleted(!completed)}
          />
          <span className={`ml-2 text-[14px]`}>{text}</span>
          <span className="absolute left-1 top-1 w-3 h-3 hidden peer-checked:block">
            <svg
              className="fill-current text-white"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
            >
              <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
            </svg>
          </span>
        </label>
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <IconButton icon={faInfo} variant="gray" size={20} />
        <IconButton icon={faEllipsisVertical} variant="outline" size={20} />
      </div>
    </div>
  );
};
