import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import { CustomSelect } from "@atomic/atoms/Forms/Select.atoms";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faCircleExclamation,
  faCommentLines,
  faEllipsisV,
  faHandMiddleFinger,
  faInfoCircle,
  faWarning,
} from "@fortawesome/pro-regular-svg-icons";
import { faBookmark } from "@fortawesome/pro-regular-svg-icons";
import { faBug, faCheckCircle } from "@fortawesome/pro-solid-svg-icons";
import React from "react";
import TaskTypeSelect from "./TaskTypeSelect";
import { useQuery } from "@apollo/client";
import {
  GET_ALL_PROJECT_STATE,
  GET_TASKS_BY_SPRINT,
} from "@graphql/tasks.graphql";
import AddTicket from "./AddTicket";
import Link from "next/link";
import {
  ISSUE_TYPES,
  PRIORITY_LEVELS,
} from "@atomic/pages/toolbox/tasks/data/Backlog";
import { useParams } from "next/navigation";
import useProjectStates from "@atomic/pages/toolbox/tasks/hooks/useProjectStates";
import { TTask } from "../../types";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface Tickets {
  expanded: boolean;
  sprintId: string;
  showForm: boolean;
  onHideForm: () => void;
}
const Tickets = (props: Tickets) => {
  const { expanded, sprintId, showForm, onHideForm } = props;
  const { data } = useQuery(GET_TASKS_BY_SPRINT, {
    variables: {
      sprintId,
    },
  });

  return (
    <ul
      className={`mt-4 transition-all duration-300 ${
        expanded && "border border-gray-300 h-0 overflow-hidden"
      }`}
    >
      {data?.getAllTasksForASprint.map((task) => (
        <Task key={task._id} {...task} />
      ))}
      {showForm && <AddTicket sprintId={sprintId} onHideForm={onHideForm} />}
    </ul>
  );
};

export default Tickets;

const Task = (task: TTask) => {
  const [state, states, setStates] = useProjectStates(task.projectStateId._id);

  const ticketType = ISSUE_TYPES[task.type];
  const priorityType = PRIORITY_LEVELS[task.priority!];
  return (
    <li key={task._id}>
      <Link
        href={`?ticket=${task._id}`}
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
      </Link>
    </li>
  );
};
