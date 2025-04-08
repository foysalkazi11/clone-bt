"use client";
import { useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCommentLines,
  faInfoCircle,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import { faEllipsisV } from "@fortawesome/pro-solid-svg-icons";
import { GET_ALL_PROJECTS } from "@graphql/tasks.graphql";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import React, { Fragment } from "react";
import routes from "routes";

const Tasks = () => {
  const navigation = useNavigation();
  const { data } = useQuery(GET_ALL_PROJECTS, {
    variables: {
      input: {
        limit: 10,
        page: 1,
        space: "home",
      },
    },
  });
  return (
    <Fragment>
      <Actionbar title="Projects">
        <Link
          href={navigation.toSpace({
            page: routes.library.tasks,
            extension: ["form"],
          })}
        >
          <IconButton icon={faPlus} variant="outline" />
        </Link>
      </Actionbar>
      <ul className="grid grid-cols-2 gap-2 m-4">
        {data?.getAllProjects.projects.map((project) => (
          <li className="p-4 border border-gray-300" key={project._id}>
            <Link
              href={navigation.toSpace({
                page: routes.library.tasks,
                extension: [project._id, "backlog"],
              })}
            >
              <h4>{project.name}</h4>
              <p className="text-sm">{project.projectKey?.key}</p>
              <footer className="flex justify-between items-center mt-2">
                <Avatar src="" size={16} />
                <span>
                  <IconButton
                    icon={faInfoCircle}
                    iconSize={16}
                    size={24}
                    className="mr-1"
                  />
                  <IconButton icon={faCommentLines} iconSize={16} size={24} />
                  <IconButton icon={faEllipsisV} iconSize={16} size={24} />
                </span>
              </footer>
            </Link>
          </li>
        ))}
      </ul>
    </Fragment>
  );
};

export default Tasks;

const Projects = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
