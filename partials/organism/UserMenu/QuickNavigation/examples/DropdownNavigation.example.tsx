import React from "react";
import {
  faUser,
  faCog,
  faQuestion,
  faInfo,
  faShield,
} from "@fortawesome/pro-solid-svg-icons";
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationItem,
  NavigationList,
} from "../components";

const DropdownNavigation: React.FC = () => {
  const handleProfileClick = () => {
    console.log("Profile clicked");
  };

  const handleSettingsClick = () => {
    console.log("Settings clicked");
  };

  const handleHelpClick = () => {
    console.log("Help clicked");
  };

  return (
    <NavigationContainer minWidth="14rem" maxHeight="60vh">
      <NavigationHeader title="User Menu" icon={faUser} />

      {/* User Actions */}
      <NavigationSection title="Account" icon={faUser} showTitle={false}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faUser} onClick={handleProfileClick}>
              View Profile
            </NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faCog} onClick={handleSettingsClick}>
              Account Settings
            </NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>

      {/* Support & Info */}
      <NavigationSection title="Support" icon={faQuestion}>
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faQuestion} onClick={handleHelpClick}>
              Help & Support
            </NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faInfo} href="/about">
              About
            </NavigationItem>
          </li>
          <li>
            <NavigationItem icon={faShield} href="/privacy">
              Privacy Policy
            </NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>
    </NavigationContainer>
  );
};

export default DropdownNavigation;
