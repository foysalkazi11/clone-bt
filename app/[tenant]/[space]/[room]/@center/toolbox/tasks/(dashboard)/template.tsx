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
import Tasks from "./_partials/Tasks";
import Stories from "./_partials/Stories";
import { useParams, useSearchParams } from "next/navigation";

const TaskDashboard = () => {
  const params = useParams<Params>();
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "tasks";
  const storyId = searchParams.get("storyId") || "";
  const ticket = searchParams.get("ticket") || "";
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
          {
            title: "Tasks",
            icon: faCheckDouble,
            active: faCheckDoubleSolid,
          },
          { title: "Stories", icon: faBookOpen, active: faBookOpenSolid },
        ]}
        href={(menu) =>
          `?type=${menu.title.toLowerCase()}${storyId ? `&storyId=${storyId}` : ""}${ticket ? `&ticket=${ticket}` : ""}`
        }
        checkActive={(menu) => type === menu.title.toLowerCase()}
      />
      <section className="px-8 pb-4 h-[calc(100vh-(60px+60px+43px))] overflow-auto scrollbar scrollbar-1">
        {type === "stories" ? <Stories /> : <Tasks tenant={params.tenant} />}
      </section>
    </Fragment>
  );
};

export default TaskDashboard;
