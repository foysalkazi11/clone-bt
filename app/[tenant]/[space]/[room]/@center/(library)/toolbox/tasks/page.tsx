"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Switchmenu from "@atomic/molecules/Switchmenu/Switchmenu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCheckDouble,
  faEllipsisV,
  faListCheck,
  faSearch,
  faSliders,
  faBookOpen,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faCheckDouble as faCheckDoubleSolid,
  faBookOpen as faBookOpenSolid,
} from "@fortawesome/pro-solid-svg-icons";

import React, { Fragment } from "react";
import Tasks from "./partials/Tasks";
import Stories from "./partials/Stories";

interface TaskDashboardProps {
  params: Params;
  searchParams: {
    type: "tasks" | "stories";
  };
}
const TaskDashboard = (props: TaskDashboardProps) => {
  const { params, searchParams } = props;

  return (
    <Fragment>
      <Actionbar
        title="Tasks"
        titlePrefix={
          <Icon icon={faListCheck} color="primary" className="mr-2" />
        }
      >
        <IconButton icon={faSliders} variant="outline" className="mr-2" />
        <IconButton icon={faSearch} variant="outline" className="mr-2" />
        <IconButton icon={faEllipsisV} variant="outline" />
      </Actionbar>
      <Switchmenu
        menus={[
          { title: "Tasks", icon: faCheckDouble, active: faCheckDoubleSolid },
          { title: "Stories", icon: faBookOpen, active: faBookOpenSolid },
        ]}
        href={(menu) => `?type=${menu.title.toLowerCase()}`}
        checkActive={(menu) => searchParams.type === menu.title.toLowerCase()}
      />
      {searchParams.type === "tasks" ? (
        <Tasks tenant={params.tenant} />
      ) : (
        <Stories />
      )}
    </Fragment>
  );
};

export default TaskDashboard;
