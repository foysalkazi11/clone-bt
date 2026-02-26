"use client";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import TaskMenu from "@atomic/pages/toolbox/tasks/partials/Menu";
import {
  faLightbulbGear,
  faSliders,
  faSearch,
  faEllipsisV,
} from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment, use } from "react";

const Reports = (props: { params: Promise<Params & { project: string }> }) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  return (
    <Fragment>
      <Actionbar
        title="Project"
        titlePrefix={
          <Icon icon={faLightbulbGear} color="primary" className="mr-2" />
        }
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
        <Menu items={[]}>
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
      <TaskMenu project={params.project} />
    </Fragment>
  );
};

export default Reports;
