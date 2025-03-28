import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Dashboard from "@atomic/pages/dashboard/Dashboard";
import { faGrid2, faUsers } from "@fortawesome/pro-light-svg-icons";
import {
  faGrid2 as faGrid2Solid,
  faUsers as faUsersSolid,
} from "@fortawesome/pro-solid-svg-icons";
import React, { Fragment, useState } from "react";
import Spacelist from "./Spacelist";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

const HubDashboard = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  return (
    <Fragment>
      <Actionbar title={activeTab} />
      <Tabs
        centered
        ariaLabel="Dashboard"
        setCurrentActiveTab={(label) => setActiveTab(label)}
        tabs={[
          {
            label: "Dashboard",
            icon: faGrid2,
            activeIcon: faGrid2Solid,
            content: <Dashboard dashboardContainerClassName="pt-8" />,
          },
          {
            label: "Space List",
            icon: faUsers,
            activeIcon: faUsersSolid,
            content: <Spacelist />,
          },
        ]}
      />
    </Fragment>
  );
};

export default HubDashboard;
