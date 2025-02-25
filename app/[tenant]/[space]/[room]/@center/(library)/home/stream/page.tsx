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

import styles from "./page.module.scss";
import { useRouter, useSearchParams } from "next/navigation";
import { HubMessageFilterTypeEnum } from "@type/graphql";
import Link from "next/link";
import { SearchParams } from "@atomic/organism/Threads/types/enums";

const Stream = () => {
  const searchParams = useSearchParams();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE);
  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <div className="px-32 py-4 flex gap-4 justify-between border-b border-slate-300">
        {CATEGORIES.map((category) => (
          <Link
            key={category.title}
            href={`?type=${encodeURIComponent(category.type)}`}
            className={`flex flex-col items-center justify-center border text-gray-400 border-gray-300 w-64 h-20 rounded-lg ${type === category.type && styles.button__active} ${styles.button}`}
          >
            <Icon icon={category.icon} size={20} />
            <span className="text-14 font-medium">{category.title}</span>
          </Link>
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
    type: "SAVED_ITEMS",
  },
  { title: "Mentions", icon: faAt, type: "MENTIONS" },
  {
    title: "Contents",
    icon: faLayerGroup,
    type: "CONTENTS",
  },
  {
    title: "Comments",
    icon: faCommentLines,
    type: "COMMENTS",
  },
];
