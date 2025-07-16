import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faEllipsisV,
  faLightSwitch,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment, useState } from "react";
import Tickets from "../tickets/Tasks";
import { SprintsQuery } from "@type/graphql";
import Menu from "@atomic/ui/button/menu/Menu.component";
import ActiveSprint from "./ActiveSprint";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faBoltLightning } from "@fortawesome/pro-solid-svg-icons";
import { format } from "date-fns";
import { parseISO } from "date-fns";

type Sprint = SprintsQuery["getAllSprintForAProject"]["sprints"][number];

const Sprint = (props: Sprint) => {
  const { _id, name, startDate, endDate, isActive } = props;
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);
  const [showActiveSprintForm, setShowActiveSprintForm] = useState(false);
  const onToggle = () => setIsExpanded((prev) => !prev);
  return (
    <Fragment>
      <ActiveSprint
        show={showActiveSprintForm}
        sprintId={_id}
        sprintName={name}
        hideModal={() => setShowActiveSprintForm(false)}
      />
      <article className="bg-gray-100 px-2 pb-2 rounded-lg mb-4">
        <header className="flex justify-between items-center h-12">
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
            <h2 className="text-lg ml-1 capitalize">{name}</h2>
            <i className="bg-gray-300 px-1 text-sm ml-2 rounded-sm">12</i>
          </div>
          {startDate && (
            <p className="flex-1 text-center">
              {format(parseISO(startDate), "MMM dd")} -{" "}
              {format(parseISO(endDate), "MMM dd")}
            </p>
          )}
          <div className="flex-1 text-right flex items-center justify-end">
            {isActive && (
              <span className="bg-gray-200 px-4 py-1 mr-8 rounded-sm flex items-center">
                Active
                <Icon icon={faBoltLightning} color="primary" className="ml-2" />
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
            <Menu
              items={
                isActive
                  ? []
                  : [
                      {
                        title: "Active",
                        icon: faBoltLightning,
                        handler() {
                          setShowActiveSprintForm(true);
                        },
                      },
                    ]
              }
            >
              <IconButton icon={faEllipsisV} color="transparent" />
            </Menu>
          </div>
        </header>
        <div
          className={`transition-all duration-300 ease-in-out overflow-hidden ${
            isExpanded ? "h-auto min-h-24 opacity-100" : "h-0 opacity-0"
          }`}
        >
          <Tickets
            sprintId={_id}
            expanded={isExpanded}
            showForm={showAddTask}
            onHideForm={() => {
              setShowAddTask(false);
            }}
          />
        </div>
      </article>
    </Fragment>
  );
};

export default Sprint;
