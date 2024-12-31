import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import React, { Fragment } from "react";
import styles from "./AdminHeader.module.scss";
import { IconDefinition, faArrowLeft } from "@fortawesome/pro-light-svg-icons";
import { faGrid } from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import routes from "routes";
//import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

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
    // router.push(participants);
    router.back();
  };

  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerContainer__wrapper}>
        <IconButton
          variant="outline"
          icon={leftIcon}
          onClick={onClose || defaultBackRoute}
        />
        <div className={styles.headerContainer__middleContainer}>
          <IconButton
            style={{ cursor: "default" }}
            variant="primary"
            icon={middleIcon}
            // iconColor="#fff"
            // iconSize={24}
          />
          <p className={styles.headerContainer__middleContainer__text}>
            {middleText}
          </p>
        </div>
        {rightSide}
      </div>
    </header>
  );
};

export default AdminHeader;
