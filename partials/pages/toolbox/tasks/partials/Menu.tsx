import Icon from "@atomic/atoms/Icon/Icon.component";
import Link from "next/link";
import React from "react";
import routes from "routes";
import CATEGORIES from "../data/TaskMenu";
import { usePathname } from "next/navigation";
import useNavigation from "hooks/useNavigation";

interface TaskMenu {
  project: string;
}
const TaskMenu = (params: TaskMenu) => {
  const navigate = useNavigation();
  const pathname = usePathname();
  return (
    <div className="flex justify-center shadow-md sticky top-0 z-10">
      <menu className="flex gap-4 lg:gap-6 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {CATEGORIES.map((category) => {
          const isActive = pathname.includes(category.path);
          return (
            <Link
              key={category.title}
              href={navigate.toSpace({
                keepContext: true,
                page: routes.library.tasks,
                extension: [params.project, category.path],
              })}
              className={`flex items-center justify-center p-2 sm:p-2 text-fg-light md:hover:text-fg-light hover:text-primary ${isActive ? "border-b border-primary text-primary" : ""}`}
            >
              <Icon
                icon={isActive ? category.active : category.icon}
                size={20}
                className="mr-1"
                color="primary"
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

export default TaskMenu;
