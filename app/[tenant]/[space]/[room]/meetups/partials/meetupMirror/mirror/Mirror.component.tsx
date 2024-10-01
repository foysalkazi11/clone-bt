"use client";
import React from "react";
import styles from "./Mirror.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faMicrophone, faVideo } from "@fortawesome/pro-light-svg-icons";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import MirrorSettings from "./MirrorSettings.component";
const menu = ["Settings", "Background", "Appearance"] as const;

const Mirror = () => {
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Settings");
  return (
    <div className={styles.mirrorContainer}>
      <div className={styles.mirrorContainer__imageContainer}>
        <img src="/background/person.png" alt="img" />
        <div className={styles.mirrorContainer__controlButtons}>
          <IconButton
            size={36}
            variant="secondary"
            icon={faVideo}
            iconSize={14}
          />
          <IconButton
            size={36}
            variant="secondary"
            icon={faMicrophone}
            iconSize={14}
          />
        </div>
      </div>

      <div className={styles.mirrorContainer__tabContainer}>
        <TabMenu
          menus={menu}
          value={tabValue}
          setTabValue={setTabValue}
          variant="outlined"
        >
          <TabContent id="Settings" value={tabValue}>
            <MirrorSettings />
          </TabContent>
          <TabContent id="Background" value={tabValue}>
            <div>Background</div>
          </TabContent>
          <TabContent id="Appearance" value={tabValue}>
            <div>Appearance</div>
          </TabContent>
        </TabMenu>
      </div>
    </div>
  );
};

export default Mirror;
