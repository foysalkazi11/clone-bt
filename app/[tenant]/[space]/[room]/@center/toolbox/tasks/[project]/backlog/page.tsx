"use client";
import React, { act, Fragment, use, useMemo, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import Sprint from "./partials/sprints/Sprint";
import { useQuery } from "@apollo/client";
import { GET_ALL_SPRINTS } from "@graphql/tasks.graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faTasks,
  faSliders,
  faSearch,
  faEllipsisV,
} from "@fortawesome/pro-solid-svg-icons";
import AddQueue from "./partials/sprints/AddQueue";
import TaskMenu from "@atomic/pages/toolbox/tasks/partials/Menu";
import { faLightbulbGear } from "@fortawesome/pro-regular-svg-icons";
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

const BacklogPanel = (props: { params: Promise<Params & { project: string }> }) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const [open, setOpen] = useState(false);
  const { data } = useQuery(GET_ALL_SPRINTS, {
    variables: {
      input: {
        projectId: params.project,
        limit: 10,
        page: 1,
      },
    },
  });
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const onDragStart = (event: any) => {};
  const onDragOver = (event: any) => {};
  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    console.log({ active, over });
  };
  return (
    <Fragment>
      <AddQueue
        show={open}
        projectId={params.project}
        hideModal={() => {
          setOpen(false);
        }}
      />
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
        <Menu
          items={[
            {
              title: "Add Queue",
              handler() {
                setOpen(true);
              },
            },
          ]}
        >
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
      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        <ul className="m-4">
          {data?.getAllSprintForAProject.sprints.map((sprint) => (
            <li key={sprint._id}>
              <Sprint {...sprint} />
            </li>
          ))}
          <li>
            <Sprint _id="story" name="Story Queue" />
          </li>
        </ul>
      </DndContext>
    </Fragment>
  );
};

export default BacklogPanel;
