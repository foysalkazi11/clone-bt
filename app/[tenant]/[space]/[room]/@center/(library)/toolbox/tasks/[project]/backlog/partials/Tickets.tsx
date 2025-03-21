import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faCircleExclamation,
  faCommentLines,
  faEllipsisV,
  faInfoCircle,
  faWarning,
} from "@fortawesome/pro-light-svg-icons";
import { faBug } from "@fortawesome/pro-solid-svg-icons";
import React from "react";

interface Tickets {
  expanded: boolean;
}
const Tickets = (props: Tickets) => {
  const { expanded } = props;
  return (
    <ul
      className={`mt-4  transition-all duration-300 ${
        expanded && "border border-gray-300 h-0 overflow-hidden"
      }`}
    >
      {TASKS.map((task) => (
        <li
          key={task.id}
          className="border-b last:border-0 border-gray-300 bg-white p-2 flex items-center"
        >
          <Checkbox size={12} />
          <Icon icon={faBug} className="mr-2" />
          <h5 className="mr-2 text-sm font-medium">BIG-1596</h5>
          <p className="flex-1">{task.description}</p>
          <select className="w-26 mr-4 py-1 text-sm hover:bg-gray-200">
            <option>To Do</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <div className="flex items-center gap-4 mr-4">
            <Icon icon={faInfoCircle} />
            <Icon icon={faCommentLines} />
            <Icon icon={faCircleExclamation} />
            <Icon icon={faWarning} />
          </div>
          <Avatar src={""} size={21} className="mr-1" />
          <IconButton icon={faEllipsisV} size={21} iconSize={12} />
        </li>
      ))}
    </ul>
  );
};

export default Tickets;

const TASKS = [
  {
    id: 1,
    title: "Task 1",
    description: "This is a description of Task 1",
    status: "todo",
    assignee: "John Doe",
    priority: "high",
    dueDate: "2022-01-01",
  },
  {
    id: 2,
    title: "Task 2",
    description: "This is a description of Task 2",
    status: "in-progress",
    assignee: "Jane Doe",
    priority: "medium",
    dueDate: "2022-01-02",
  },
  {
    id: 3,
    title: "Task 3",
    description: "This is a description of Task 3",
    status: "done",
    assignee: "John Doe",
    priority: "low",
    dueDate: "2022-01-03",
  },
];
