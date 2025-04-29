import React, { useMemo } from "react";
import { useQuery } from "@apollo/client";
import { GET_TASKS_BY_SPRINT } from "@graphql/tasks.graphql";
import AddTicket from "./AddTicket";
import Task from "./Task";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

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
  const taskIds = useMemo(() => {
    return data?.getAllTasksForASprint.map((task) => task._id) || [];
  }, [data?.getAllTasksForASprint]);

  return (
    <ul
      className={`transition-all duration-300 ${
        expanded && "border border-gray-300 h-0 overflow-hidden"
      }`}
    >
      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        {data?.getAllTasksForASprint.map((task) => (
          <Task key={task._id} {...task} />
        ))}
      </SortableContext>
      {showForm && <AddTicket sprintId={sprintId} onHideForm={onHideForm} />}
    </ul>
  );
};

export default Tickets;
