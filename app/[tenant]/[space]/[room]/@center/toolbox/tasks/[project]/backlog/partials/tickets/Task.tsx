import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faCommentLines,
  faEllipsisV,
  faHandMiddleFinger,
  faInfoCircle,
} from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import Link from "next/link";
import {
  ISSUE_TYPES,
  PRIORITY_LEVELS,
} from "@atomic/pages/toolbox/tasks/data/Backlog";
import useProjectStates from "@atomic/pages/toolbox/tasks/hooks/useProjectStates";
import { TTask } from "../../types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const Task = (task: TTask) => {
  const [state, states, setStates] = useProjectStates(task.projectStateId);
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id: task._id,
      data: {
        type: "Task",
      },
    });

  const ticketType = ISSUE_TYPES[task.type];
  const priorityType = PRIORITY_LEVELS[task.priority!];
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <li
      key={task._id}
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
    >
      <span
        // href={`?ticket=${task._id}`}
        className="border-b last:border-0 h-10 border-gray-300 bg-white p-2 flex items-center hover:bg-gray-200"
      >
        {/* <Checkbox size={12} /> */}
        <div className="w-6">&nbsp;</div>
        <div className="w-4">
          <Icon
            icon={ticketType?.icon || faHandMiddleFinger}
            color={ticketType?.color || "#000"}
          />
        </div>
        <h5 className="mx-5 text-sm font-medium uppercase w-16">
          {task.taskId}
        </h5>
        <p className="flex-1 text-base">{task.name}</p>
        <select
          className="mr-4 py-1 text-sm bg-transparent hover:bg-gray-200"
          value={state}
          onChange={(e) => setStates(task._id, e.target.value)}
        >
          {states.map((state) => (
            <option key={state._id} value={state._id}>
              {state.stateName}
            </option>
          ))}
        </select>
        <div className="flex justify-center items-center gap-4 mr-4 w-32">
          <Icon icon={faInfoCircle} />
          <Icon icon={faCommentLines} />
          <Icon icon={priorityType.icon} color={priorityType.color} />
        </div>
        <Avatar userId={task.assignee._id} size={21} className="mr-1" />
        <IconButton icon={faEllipsisV} size={21} iconSize={12} />
      </span>
    </li>
  );
};

export default Task;
