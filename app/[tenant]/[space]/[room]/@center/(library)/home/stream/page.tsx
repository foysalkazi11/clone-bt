"use client";

import Icon from "@atomic/atoms/Icon/Icon.component";
import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import {
  faAt,
  faCommentLines,
  faLayerGroup,
  faThumbTack,
} from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment } from "react";

const Stream = () => {
  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <div className="px-64 py-8 flex gap-8 justify-between shadow-sm border-gray-300">
        {CATEGORIES.map((category) => (
          <button
            key={category.title}
            className="flex flex-col items-center justify-center border text-gray-400 border-gray-300 w-64 h-32 rounded-sm"
          >
            <Icon icon={category.icon} size={20} />
            <span className="text-14 font-medium">{category.title}</span>
          </button>
        ))}
      </div>
      <SpaceThread />
    </Fragment>
  );
};

export default Stream;

const CATEGORIES = [
  {
    title: "Saved Items",
    icon: faThumbTack,
  },
  { title: "Mentions", icon: faAt },
  {
    title: "Content",
    icon: faLayerGroup,
  },
  {
    title: "Comments",
    icon: faCommentLines,
  },
];
