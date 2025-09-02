import React from "react";
import {
  faHome,
  faUser,
  faCog,
  faChartBar,
  faEnvelope,
  faBell,
  faSignOutAlt,
} from "@fortawesome/pro-solid-svg-icons";
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationItem,
  NavigationList,
} from "../components";

const SidebarNavigation: React.FC = () => {
  const handleLogout = () => {
    // Handle logout logic
    console.log("Logging out...");
  };

  return (
    <NavigationContainer minWidth="16rem" maxHeight="100vh">
      <NavigationHeader title="Dashboard" icon={faHome} />

      {/* Main Navigation */}
      <NavigationSection title="Main" icon={faHome}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faHome} href="/dashboard">
              Dashboard
            </NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faUser} href="/profile">
              Profile
            </NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faChartBar} href="/analytics">
              Analytics
            </NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>

      {/* Communication */}
      <NavigationSection title="Communication" icon={faEnvelope}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faEnvelope} href="/messages">
              Messages
            </NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faBell} href="/notifications">
              Notifications
            </NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>

      {/* Settings */}
      <NavigationSection title="Settings" icon={faCog}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faCog} href="/settings">
              General Settings
            </NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>

      {/* Bottom Actions */}
      <div style={{ marginTop: "auto", paddingTop: "1rem" }}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem
              icon={faSignOutAlt}
              onClick={handleLogout}
              iconColor="error"
            >
              Logout
            </NavigationItem>
          </li>
        </NavigationList>
      </div>
    </NavigationContainer>
  );
};

export default SidebarNavigation;
