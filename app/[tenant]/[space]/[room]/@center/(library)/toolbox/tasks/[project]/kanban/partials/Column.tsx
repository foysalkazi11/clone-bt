import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useDroppable } from "@dnd-kit/core";
import React from "react";

import {
  faEllipsisV,
  faInfo,
  faPlus,
} from "@fortawesome/pro-regular-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Task from "./Task";
import { ca } from "date-fns/locale";

interface ColumnProps {
  title: string;
  icon: any;
  type: string;
}

const Column = (category: ColumnProps) => {
  const { isOver, setNodeRef } = useDroppable({
    id: category.type,
  });
  const style = {
    color: isOver ? "green" : undefined,
  };
  return (
    <li
      key={category.title}
      ref={setNodeRef}
      style={style}
      className="w-1/3 bg-gray-100"
    >
      <h4 className="flex justify-between items-center p-2 text-lg">
        {category.title}
        <div className="flex">
          <IconButton
            icon={faPlus}
            size={24}
            variant="outline"
            className="mr-1"
          />
          <IconButton icon={faEllipsisV} size={24} variant="outline" />
        </div>
      </h4>
      <ul>
        {Issues.filter((issue) => issue.type === category.type).map((issue) => (
          <Task key={issue.title} {...issue} />
        ))}
      </ul>
    </li>
  );
};

export default Column;

const Issues = [
  { title: "Enter meetup by pascode and flow", type: "todo" },
  { title: "Issue 2", type: "inprogress" },
  { title: "Issue 3", type: "done" },
  { title: "Issue 4", type: "todo" },
  { title: "Issue 5", type: "inprogress" },
  { title: "Issue 6", type: "done" },
  { title: "Issue 7", type: "todo" },
  { title: "Issue 8", type: "inprogress" },
  { title: "Issue 9", type: "done" },
  { title: "Issue 10", type: "todo" },
  { title: "Issue 11", type: "inprogress" },
  { title: "Issue 12", type: "done" },
  { title: "Issue 13", type: "todo" },
  { title: "Issue 14", type: "inprogress" },
  // { title: "Issue 15", type: "done" },
  // { title: "Issue 16", type: "todo" },
  // { title: "Issue 17", type: "inprogress" },
  // { title: "Issue 18", type: "done" },
  // { title: "Issue 19", type: "todo" },
  // { title: "Issue 20", type: "inprogress" },
  // { title: "Issue 21", type: "done" },
  // { title: "Issue 22", type: "todo" },
  // { title: "Issue 23", type: "inprogress" },
  // { title: "Issue 24", type: "done" },
  // { title: "Issue 25", type: "todo" },
  // { title: "Issue 26", type: "inprogress" },
  // { title: "Issue 27", type: "done" },
  // { title: "Issue 28", type: "todo" },
  // { title: "Issue 29", type: "inprogress" },
  // { title: "Issue 30", type: "done" },
];
