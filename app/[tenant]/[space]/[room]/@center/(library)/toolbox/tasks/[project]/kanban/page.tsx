"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEllipsisV,
  faInfo,
  faPlus,
  faSearch,
  faSliders,
  faTasks,
} from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import Columns from "./partials/Column";

const TasksCenter = () => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );
  return (
    <Fragment>
      <DndContext sensors={sensors}>
        <ul className="flex gap-4 p-4 pt-6 min-h-full overflow-auto">
          {Categories.map((category) => (
            <Columns key={category.title} {...category} />
          ))}
        </ul>
      </DndContext>
    </Fragment>
  );
};

export default TasksCenter;

const Categories = [
  { title: "To Do", icon: faTasks, type: "todo" },
  { title: "In Progress", icon: faTasks, type: "inprogress" },
  { title: "Done", icon: faTasks, type: "done" },
];
