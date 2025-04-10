import React from "react";
import {
  faAt,
  faCommentLines,
  faLayerGroup,
  faThumbTack,
  faMessages,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faAt as faAtSolid,
  faCommentLines as faCommentLinesSolid,
  faLayerGroup as faLayerGroupSolid,
  faThumbTack as faThumbTackSolid,
  faMessages as faMessagesSolid,
} from "@fortawesome/pro-solid-svg-icons";

import styles from "./Categories.module.scss";
import { useSearchParams } from "next/navigation";
import { SearchParams } from "../types/enums";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import routes from "routes";
import Icon from "@atomic/atoms/Icon/Icon.component";

const Categories = () => {
  const navigate = useNavigation();
  const searchParams = useSearchParams();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || "";

  // const handleCategoryRoute = (type: string) => {
  //   let route = "";
  //   if (type) {
  //     route = navigate.toSpace({
  //       keepContext: true,
  //       page: routes.library.stream,

  //       queryParams: { type },
  //     });
  //   } else {
  //     route = navigate.toSpace({
  //       keepContext: true,
  //       page: routes.library.stream,
  //     });
  //   }
  // };

  return (
    <div className="flex justify-center shadow-md sticky top-0 z-10">
      <menu className=" flex gap-4 lg:gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {CATEGORIES.map((category) => {
          const isActive = type === category.type;
          return (
            <Link
              key={category.title}
              href={
                category.title === "All"
                  ? navigate.toSpace({
                      keepContext: true,
                      page: routes.library.stream,
                    })
                  : isActive
                    ? `?`
                    : `?type=${encodeURIComponent(category.type)}`
              }
              className={`flex items-center justify-center py-[0.6rem]  px-2 sm:py-[0.6rem] sm:px-2 ${isActive && styles.button__active} ${styles.button}`}
            >
              <Icon
                icon={isActive ? category.active : category.icon}
                size={20}
                className="mr-1"
              />
              <span className="text-14 font-medium text-nowrap">
                {category.title}
              </span>
            </Link>
          );
        })}
      </menu>
    </div>
  );
};

export default Categories;

const CATEGORIES = [
  { title: "All", icon: faMessages, active: faMessagesSolid, type: "" },
  {
    title: "Saved Items",
    icon: faThumbTack,
    active: faThumbTackSolid,
    type: "SAVED_ITEMS",
  },
  { title: "Mentions", icon: faAt, active: faAtSolid, type: "MENTIONS" },
  {
    title: "Contents",
    icon: faLayerGroup,
    active: faLayerGroupSolid,
    type: "CONTENTS",
  },
  {
    title: "Comments",
    icon: faCommentLines,
    active: faCommentLinesSolid,
    type: "COMMENTS",
  },
];
