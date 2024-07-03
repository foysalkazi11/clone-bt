"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import AbsolutePanelPanel, {
  PanelHeader,
} from "@atomic/molecules/Panel/AbsolutePanel/AbsolutePanel.component";
import Participants from "@atomic/templates/participants/page";
import { faCircleUser, faGear } from "@fortawesome/pro-light-svg-icons";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Access from "./partials/access/Access.component";
import Visibility from "./partials/visibility/Visibility.component";

const SpaceParticipant = ({ params }: PageProps) => {
  const [isOpenSettingsPanel, setIsOpenSettingsPanel] =
    useState<boolean>(false);
  const [toggler, setToggler] = React.useState(true);

  // toggle Settings panel
  const toggleSettingsPanel = () => {
    setIsOpenSettingsPanel(!isOpenSettingsPanel);
  };
  return (
    <>
      <Participants
        spaceSlug={params.space || ""}
        moreMenu={
          <>
            <Icon
              onClick={toggleSettingsPanel}
              icon={faGear}
              color="primary"
              size={16}
            />
          </>
        }
      />

      <AbsolutePanelPanel
        open={isOpenSettingsPanel}
        onToggle={toggleSettingsPanel}
        onOpen={() => setIsOpenSettingsPanel(true)}
        direction="right"
        always={true}
        icon={faGear}
      >
        <PanelHeader
          // icon={faCircleUser}
          title="Participant"
          onClosePanel={toggleSettingsPanel}
        />
        <div className={styles.sidePanelContainer}>
          <div className={styles.sidePanelContainer__toggle}>
            <ToggleCard
              noRoute
              toggler={toggler}
              setTogglerFunc={setToggler}
              leftToggleHeading="Access"
              rightToggleHeading="Visibility"
              headingStyle={{
                padding: "15px 5px",
              }}
            />
          </div>
          <div className={styles.sidePanelContainer__content}>
            {toggler ? <Access /> : <Visibility />}
          </div>
        </div>
      </AbsolutePanelPanel>
    </>
  );
};

export default SpaceParticipant;
