import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { CSS } from "@dnd-kit/utilities";
import { faInfo } from "@fortawesome/pro-regular-svg-icons";
import React from "react";
import { TTicket } from "../types";
import { useSortable } from "@dnd-kit/sortable";

type TaskProps = TTicket;
const Ticket = (ticket: TaskProps) => {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: ticket._id,
    data: {
      type: "Ticket",
      ticket,
    },
  });

  return (
    <li
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        transition,
        transform: CSS.Transform.toString(transform),
      }}
      className="h-28 bg-white p-2 m-2 border border-gray-200 rounded-lg flex flex-col cursor-grab"
    >
      <h5 className="text-base grow">{ticket.name}</h5>
      <div></div>
      <footer className="flex justify-between items-center">
        <span className="text-sm flex items-center gap-1">
          <Avatar src={""} size={16} />
          BIG-1589
        </span>
        <span>
          <IconButton icon={faInfo} iconSize={14} size={24} />
        </span>
      </footer>
    </li>
  );
};

export default Ticket;
