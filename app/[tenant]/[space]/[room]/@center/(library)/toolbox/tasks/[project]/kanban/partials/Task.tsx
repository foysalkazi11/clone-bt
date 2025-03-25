import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { useDraggable } from "@dnd-kit/core";
import { faInfo } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

interface Task {
  title: string;
}
const Task = (task: Task) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.title,
  });
  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <li
      key={task.title}
      ref={setNodeRef}
      style={style}
      className="h-28 bg-white p-2 m-2 border border-gray-300 rounded-lg flex flex-col"
      {...listeners}
      {...attributes}
    >
      <h5 className="text-base grow">{task.title}</h5>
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

export default Task;
