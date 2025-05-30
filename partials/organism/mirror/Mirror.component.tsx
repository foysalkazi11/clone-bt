"use client";
import React from "react";
import styles from "./Mirror.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faCircleArrowUp,
  faMicrophone,
  faMicrophoneSlash,
  faVideo,
  faVideoSlash,
} from "@fortawesome/pro-solid-svg-icons";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import MirrorSettings, { MeetupButton } from "./MirrorSettings.component";
import { usePreview } from "@av-meetup-react/contexts";
import { CameraPreview } from "@av-meetup-react/components";
import BackgroundTab from "./partials/BackgroundTab.component";
import AppearanceTab from "./partials/AppearanceTab.component";
import { MirrorProvider, useMirror } from "./partials/contexts/MirrorContext";
import { withMirrorProvider } from "./partials/contexts/withMirrorProvider";

const menu = ["Settings", "Background", "Appearance"] as const;

type MirrorProps = {
  joinNow?: () => void;
  applyChanges?: () => void;
  showJoinButton?: boolean;
  showApplyChangeButton?: boolean;
  joinNowLoading?: boolean;
};

const Mirror = withMirrorProvider(
  ({
    joinNow = () => {},
    applyChanges = () => {},
    showJoinButton = true,
    showApplyChangeButton = false,
    joinNowLoading = false,
  }: MirrorProps) => {
    const [tabValue, setTabValue] =
      React.useState<(typeof menu)[number]>("Settings");
    const { state, actions } = usePreview();
    const {
      backgroundSettings,
      appearanceSettings,
      updateBackgroundSettings,
      updateAppearanceSettings,
    } = useMirror();

    return (
      <div className={styles.mirrorContainer}>
        {showJoinButton && (
          <MeetupButton
            butText="Enter Meetup"
            onClick={joinNow}
            className="mb-5"
            variant={joinNowLoading ? "primaryContain" : "primary"}
            loading={joinNowLoading}
          />
        )}
        {showApplyChangeButton && (
          <MeetupButton
            butText="Apply Changes"
            onClick={applyChanges}
            className="mb-5"
            icon={faCircleArrowUp}
          />
        )}

        <div className={styles.mirrorContainer__imageContainer}>
          <CameraPreview
            autoPlay
            playsInline
            className={`${styles.mirrorContainer__imageContainer__preview}`}
          />

          <div className={styles.mirrorContainer__controlButtons}>
            <IconButton
              size={32}
              variant="primary"
              icon={state.isCameraEnabled ? faVideo : faVideoSlash}
              iconSize={14}
              onClick={() =>
                state.isCameraEnabled
                  ? actions.disableCamera()
                  : actions.enableCamera()
              }
            />
            <IconButton
              size={32}
              variant="primary"
              icon={
                state.isMicrophoneEnabled ? faMicrophone : faMicrophoneSlash
              }
              iconSize={14}
              onClick={() =>
                state.isMicrophoneEnabled
                  ? actions.disableMicrophone()
                  : actions.enableMicrophone()
              }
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
              <MirrorSettings joinNow={joinNow} />
            </TabContent>

            <TabContent id="Background" value={tabValue}>
              <BackgroundTab
                onBackgroundChange={updateBackgroundSettings}
                initialBackgroundSettings={backgroundSettings || undefined}
              />
            </TabContent>

            <TabContent id="Appearance" value={tabValue}>
              <AppearanceTab
                onAppearanceChange={updateAppearanceSettings}
                initialAppearanceSettings={appearanceSettings || undefined}
              />
            </TabContent>
          </TabMenu>
        </div>
      </div>
    );
  },
);

export default Mirror;
