import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { CSS } from "@dnd-kit/utilities";
import React, { useMemo } from "react";

import {
  faEllipsisV,
  faInfo,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import Task from "./Ticket";
import { TProjectStatus, TTicket } from "../types";
import { SortableContext, useSortable } from "@dnd-kit/sortable";

interface ColumnProps {
  status: TProjectStatus;
  tickets: TTicket[];
}
const Column = (props: ColumnProps) => {
  const { status, tickets } = props;
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: status._id,
    data: {
      type: "Column",
      column: status,
    },
  });
  const ticketIds = useMemo(
    () => tickets.map((ticket) => ticket._id),
    [tickets],
  );
  return (
    <li ref={setNodeRef} className="w-[300px] bg-gray-50">
      <header
        {...attributes}
        {...listeners}
        className="flex justify-between items-center p-2 "
      >
        <h4 className="flex items-center text-black text-lg">
          {status.stateName}
          <i className="ml-4 text-xs bg-gray-300 py-1 px-2 rounded">
            {tickets.length}
          </i>
        </h4>
        <div className="flex">
          <IconButton
            icon={faPlus}
            size={24}
            color="transparent"
            variant="outline"
            className="mr-1"
          />
          <IconButton icon={faEllipsisV} size={24} />
        </div>
      </header>
      <ul className="min-h-[30rem] overflow-auto">
        <SortableContext items={ticketIds}>
          {tickets.map((issue) => (
            <Task key={issue._id} {...issue} />
          ))}
        </SortableContext>
      </ul>
    </li>
  );
};

export default Column;
