import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import React, { Fragment } from "react";
import styles from "./AdminHeader.module.scss";
import { IconDefinition, faArrowLeft } from "@fortawesome/pro-light-svg-icons";
import { faGrid } from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import routes from "routes";

export type AdminHeaderProps = {
  leftIcon?: IconDefinition;
  leftSide?: React.ReactNode;
  middleIcon?: IconDefinition;
  middleText?: string;
  rightSide?: React.ReactNode;
  onClose?: () => void;
};

const AdminHeader = ({
  onClose,
  leftIcon = faArrowLeft,
  middleIcon = faGrid,
  rightSide = <span />,
  middleText = "Title",
}: AdminHeaderProps) => {
  const router = useRouter();
  const { toSpace } = useNavigation();
  const { room, meetup } = useParams();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;

  const participants = toSpace(
    {
      page: routes.library.participants,
    },
    isRoom,
    isMeetup,
  );

  const defaultBackRoute = () => {
    router.push(participants);
  };

  return (
    <div className={styles.headerContainer}>
      <IconButton
        variant="outline"
        icon={leftIcon}
        onClick={onClose || defaultBackRoute}
      />
      <div className={styles.headerContainer__middleContainer}>
        <IconButton icon={middleIcon} iconSize={24} />
        <p className={styles.headerContainer__middleContainer__text}>
          {middleText}
        </p>
      </div>
      {rightSide}
    </div>
  );
};

type SettingPageWrapperProps = {
  headerProps?: AdminHeaderProps;
  children: React.ReactNode;
};

export const SettingPageWrapper = ({
  headerProps,
  children,
}: SettingPageWrapperProps) => {
  return (
    <Fragment>
      <AdminHeader
        {...headerProps}
        // onClose={() => router.push(participants)}
        // middleText="Profile Settings"
        // middleIcon={faBuilding}
      />
      <div className={styles.settingsPageWrapper}>{children}</div>
    </Fragment>
  );
};

export default AdminHeader;
