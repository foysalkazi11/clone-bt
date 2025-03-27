"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEllipsisV,
  faInfo,
  faLightbulbGear,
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
import TaskMenu from "@atomic/pages/toolbox/tasks/partials/Menu";
import Menu from "@atomic/atoms/Menu/Menu.component";

const TasksCenter = ({ params }: { params: Params & { project: string } }) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );
  return (
    <Fragment>
      <Actionbar
        title="Project"
        titlePrefix={
          <Icon icon={faLightbulbGear} color="primary" className="mr-2" />
        }
        titleSuffix={
          <div className="flex items-center ml-4">
            <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
              Bigtopa Dev
            </button>
            <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
              Final Alpha Launch 5
            </button>
          </div>
        }
      >
        <IconButton
          variant="outline"
          icon={faSliders}
          className="mr-2"
          onClick={() => {
            console.log("Close");
          }}
        />
        <IconButton
          variant="outline"
          icon={faSearch}
          className="mr-2"
          onClick={() => {
            console.log("Close");
          }}
        />
        <Menu items={[]}>
          <IconButton
            variant="outline"
            icon={faEllipsisV}
            className="mr-2"
            onClick={() => {
              console.log("Close");
            }}
          />
        </Menu>
      </Actionbar>
      <TaskMenu project={params.project} />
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
