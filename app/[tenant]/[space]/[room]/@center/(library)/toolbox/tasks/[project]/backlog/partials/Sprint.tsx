import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV, faPlus } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import Tickets from "./Tickets";
import { SprintsQuery } from "@type/graphql";
import { format, parseISO } from "date-fns";

type Sprint = SprintsQuery["getAllSprintForAProject"]["sprints"][number];

const Sprint = (props: Sprint) => {
  const { _id, name, startDate, endDate, isActive } = props;
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const onToggle = () => setIsExpanded((prev) => !prev);
  return (
    <article className="bg-gray-100 px-2 py-4 rounded-lg mb-4">
      <header className="flex justify-between items-center">
        <div className="flex items-center flex-1">
          <button className={`rounded-full p-1`} onClick={onToggle}>
            <svg
              className={`w-5 h-5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <h2 className="text-lg ml-1">{name}</h2>
          <i className="bg-gray-300 px-1 text-sm ml-2 rounded-sm">12</i>
        </div>
        <p className="flex-1 text-center">
          {/* {format(parseISO(startDate), "MM dd")} - Mar 9 */}
        </p>
        <div className="flex-1 text-right flex items-center justify-end">
          {isActive && (
            <span className="bg-gray-200 px-4 py-1 mr-8 rounded-sm">
              Active
            </span>
          )}
          {!showAddTask && (
            <IconButton
              icon={faPlus}
              variant="outline"
              className="mr-1"
              color="transparent"
              onClick={() => setShowAddTask(true)}
            />
          )}
          <IconButton
            icon={faEllipsisV}
            variant="outline"
            color="transparent"
          />
        </div>
      </header>
      <Tickets
        sprintId={_id}
        expanded={isExpanded}
        showForm={showAddTask}
        onHideForm={() => {
          setShowAddTask(false);
        }}
      />
    </article>
  );
};

export default Sprint;
