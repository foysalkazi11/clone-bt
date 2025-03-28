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
import React, { Fragment, useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Columns from "./partials/Column";
import TaskMenu from "@atomic/pages/toolbox/tasks/partials/Menu";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { useQuery } from "@apollo/client";
import { GET_ALL_PROJECT_STATE } from "@graphql/tasks.graphql";
import useTicketDetail from "@atomic/pages/toolbox/tasks/hooks/useTicketDetail";
import { TProjectStatus } from "./types";

const TasksCenter = ({ params }: { params: Params & { project: string } }) => {
  const ticket = useTicketDetail();
  const [columns, setColumns] = useState<TProjectStatus[]>([]);
  const { data } = useQuery(GET_ALL_PROJECT_STATE, {
    variables: {
      projectId: params.project,
    },
    onCompleted(data) {
      if (!data) return;
      setColumns(data.getAllProjectState || []);
    },
  });
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );
  const columnIds = useMemo(
    () => columns.map((column) => column._id),
    [columns],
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
          <SortableContext items={columnIds}>
            {data?.getAllProjectState.map((state) => (
              <Columns key={state.stateName} {...state} />
            ))}
          </SortableContext>
        </ul>
      </DndContext>
    </Fragment>
  );
};

export default TasksCenter;
