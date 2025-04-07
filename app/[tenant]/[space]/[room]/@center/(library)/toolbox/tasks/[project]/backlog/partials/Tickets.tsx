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
} from "@fortawesome/pro-light-svg-icons";
import { faBookmark } from "@fortawesome/pro-regular-svg-icons";
import { faBug, faCheckCircle } from "@fortawesome/pro-solid-svg-icons";
import React from "react";
import TaskTypeSelect from "./TaskTypeSelect";
import { useQuery } from "@apollo/client";
import { GET_TASKS_BY_SPRINT } from "@graphql/tasks.graphql";
import AddTicket from "./tickets/AddTicket";
import Link from "next/link";
import { ISSUE_TYPES } from "@atomic/pages/toolbox/tasks/data/Backlog";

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
      {data?.getAllTasksForASprint.map((ticket) => {
        const ticketType = ISSUE_TYPES[ticket.type];
        return (
          <li key={ticket._id}>
            <Link
              href={`?ticket=${ticket._id}`}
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
                {ticket.taskId}
              </h5>
              <p className="flex-1 text-base">{ticket.name}</p>
              <select className="mr-4 py-1 text-sm bg-transparent hover:bg-gray-200">
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
              <div className="flex justify-center items-center gap-4 mr-4 w-32">
                <Icon icon={faInfoCircle} />
                <Icon icon={faCommentLines} />
                <Icon icon={faCircleExclamation} />
                <Icon icon={faWarning} />
              </div>
              <Avatar src={""} size={21} className="mr-1" />
              <IconButton icon={faEllipsisV} size={21} iconSize={12} />
            </Link>
          </li>
        );
      })}
      {showForm && <AddTicket sprintId={sprintId} onHideForm={onHideForm} />}
    </ul>
  );
};

export default Tickets;

const options: any[] = [
  { value: "bug", label: <Icon icon={faBug} /> },
  { value: "task", label: <Icon icon={faCheckCircle} /> },
  { value: "story", label: <Icon icon={faBookmark} /> },
];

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
