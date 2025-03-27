"use client";

import React, { Fragment, useState } from "react";
import Sprint from "./partials/Sprint";
import { useQuery } from "@apollo/client";
import { GET_ALL_SPRINTS } from "@graphql/tasks.graphql";
import CATEGORIES from "@atomic/pages/toolbox/tasks/data/TaskMenu";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faTasks,
  faSliders,
  faSearch,
  faEllipsisV,
} from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import routes from "routes";
import AddQueue from "./partials/sprints/AddQueue";

import styles from "./page.module.scss";

const BacklogPanel = ({ params }: { params: Params & { project: string } }) => {
  const navigate = useNavigation();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data } = useQuery(GET_ALL_SPRINTS, {
    variables: {
      input: {
        projectId: params.project,
        limit: 10,
        page: 1,
      },
    },
  });
  return (
    <Fragment>
      <AddQueue
        show={open}
        projectId={params.project}
        hideModal={() => {
          setOpen(false);
        }}
      />
      <Actionbar
        title="Tasks"
        titlePrefix={<Icon icon={faTasks} className="mr-2" />}
        titleSuffix={
          <div className="flex items-center ml-4">
            <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
              Bigtopa Dev
            </button>
            <button className="text-sm bg-gray-100 px-2 py-1 rounded-xl ml-1">
              Final Alpha Launch 5
            </button>
          </div>
        }
      >
        <IconButton
          variant="outline"
          icon={faSliders}
          className="mr-2"
          onClick={() => {
            console.log("Close");
          }}
        />
        <IconButton
          variant="outline"
          icon={faSearch}
          className="mr-2"
          onClick={() => {
            console.log("Close");
          }}
        />
        <Menu
          items={[
            {
              title: "Add Queue",
              handler() {
                setOpen(true);
              },
            },
          ]}
        >
          <IconButton
            variant="outline"
            icon={faEllipsisV}
            className="mr-2"
            onClick={() => {
              console.log("Close");
            }}
          />
        </Menu>
      </Actionbar>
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
                className={`flex items-center justify-center p-2 sm:p-2 ${isActive && styles.button__active} ${styles.button}`}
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
      <ul className="m-4">
        {data?.getAllSprintForAProject.sprints.map((sprint) => (
          <li key={sprint._id}>
            <Sprint {...sprint} />
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default BacklogPanel;
