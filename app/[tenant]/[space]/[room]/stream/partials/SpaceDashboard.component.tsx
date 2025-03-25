import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Dashboard from "@atomic/pages/dashboard/Dashboard";
import React, { Fragment } from "react";

const SpaceDashboard = () => {
  return (
    <Fragment>
      <Actionbar title={"Dashboard"} />
      <Dashboard />
    </Fragment>
  );
};

export default SpaceDashboard;
