import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import {
  faLocationDot,
  faStar,
  faClock,
  faWifi,
  faAddressBook,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./QuickContract.module.scss";
import { useQuery, useReactiveVar } from "@apollo/client";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { GET_ALL_RECENT_AND_FAVORITE_USER_LIST } from "@graphql/user.graphql";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import getUserName from "utils/string/userName";
import Status from "@atomic/atoms/Status/Status.component";
import { userStatus } from "hooks/api/useActivitiyStatus";
import { useUser } from "context/Auth.context";
import TippyTooltip from "library/tippy";
import { UserPopupMenu } from "../User.component";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const QuickContract = ({
  iconButtonProps,
}: {
  iconButtonProps?: IconButtonProps;
}) => {
  const [opened, setOpened] = useState(false);
  const isMd = useMediaQuery("md");
  const [showContract, setShowContract] = useState(false);
  if (isMd) {
    return (
      <>
        <Modal
          width="37.5000rem"
          close={false}
          show={showContract}
          hideModal={() => setShowContract(false)}
        >
          <Drawer
            containerStyle={{ boxShadow: "none" }}
            isMobileView={true}
            hideModal={() => setShowContract(false)}
          />
        </Modal>
        <IconButton
          icon={faAddressBook}
          variant="outline"
          className="mr-4"
          active={opened}
          onClick={() => {
            setShowContract(true);
          }}
          {...iconButtonProps}
        />
      </>
    );
  }
  return (
    <Tippy
      content={opened ? <Drawer /> : <></>}
      trigger="click"
      interactive
      // onShown={() => setOpened(true)}
      onHide={() => setOpened(false)}
    >
      <IconButton
        icon={faAddressBook}
        variant="outline"
        className="mr-4"
        active={opened}
        onClick={() => setOpened((prev) => !prev)}
        {...iconButtonProps}
      />
    </Tippy>
  );
};

export default QuickContract;

const Drawer = ({
  containerStyle = {},
  isMobileView = false,
  hideModal = () => {},
}: {
  containerStyle?: React.CSSProperties;
  isMobileView?: boolean;
  hideModal?: () => void;
}) => {
  const { id: userId } = useUser();
  const { startConversation, loading: startConversationLoading } =
    useStartConversation();
  const { data: recentAndFavoriteDate, loading: recentAndFavoriteLoading } =
    useQuery(GET_ALL_RECENT_AND_FAVORITE_USER_LIST, {
      variables: { limit: 5 },
      fetchPolicy: "cache-and-network",
    });

  const status = useReactiveVar(userStatus);
  const loading = recentAndFavoriteLoading;
  const recentAndFavoriteUserList =
    recentAndFavoriteDate?.getAllRecentAndFavoriteUsers;

  return (
    <section className={styles.drawer} style={containerStyle}>
      <header className={styles.drawer__header}>
        <div className="flex items-center">
          <Icon icon={faAddressBook} size={21} />
          <h2>Quick Contact</h2>
        </div>
        {isMobileView && (
          <IconButton
            size={24}
            iconSize={16}
            variant="gray"
            iconColor="gray"
            icon={faTimes}
            onClick={hideModal}
          />
        )}
      </header>

      <h3 className={styles.drawer__title}>
        Recent <Icon icon={faClock} />
      </h3>
      <ul className={styles.drawer__menu}>
        {loading ? (
          <Skeletons />
        ) : (
          recentAndFavoriteUserList?.recentUsers.map((user) => {
            return (
              <TippyTooltip
                key={user?._id}
                content={
                  user?._id === userId ? null : (
                    <UserPopupMenu userInfo={user} />
                  )
                }
                interactive={true}
              >
                <li>
                  <Avatar
                    // statusPosition="top-right"
                    status={status[user._id]?.online ? "online" : "offline"}
                    src={user?.image}
                    avatarClick={() =>
                      user?._id !== userId && startConversation([user?._id!])
                    }
                    className="cursor-pointer"
                  />

                  <span> {getUserName(user)}</span>
                  {status[user._id]?.isInMeet && (
                    <Icon
                      icon={faWifi}
                      size={16}
                      color="var(--color-accepted)"
                      style={{ transform: "rotate(45deg)" }}
                      className="mr-1"
                    />
                  )}
                </li>
              </TippyTooltip>
            );
          })
        )}
      </ul>
      <h3 className={styles.drawer__title}>
        Favorite <Icon icon={faStar} />
      </h3>
      <ul className={styles.drawer__menu}>
        {loading ? (
          <Skeletons />
        ) : (
          recentAndFavoriteUserList?.favoriteUsers.map((user) => {
            return (
              <TippyTooltip
                key={user?._id}
                content={
                  user?._id === userId ? null : (
                    <UserPopupMenu userInfo={user} />
                  )
                }
                interactive={true}
              >
                <li>
                  <Avatar
                    // statusPosition="top-right"
                    status={status[user._id] ? "online" : "offline"}
                    src={user?.image}
                  />{" "}
                  <span> {getUserName(user)}</span>
                  {status[user?._id]?.isInMeet && (
                    <Icon
                      icon={faWifi}
                      size={16}
                      color="var(--color-accepted)"
                      style={{ transform: "rotate(45deg)" }}
                      className="mr-1"
                    />
                  )}
                </li>
              </TippyTooltip>
            );
          })
        )}
      </ul>
    </section>
  );
};

const Skeletons = () => {
  return [1, 2, 3, 4].map((num) => (
    <div key={num} className={styles.linkSkeleton}>
      <Skeleton width={25} height={25} className={styles.linkSkeleton__icon} />
      <div className={styles.linkSkeleton__content}>
        <Skeleton height={25} width={"100%"} />
      </div>
    </div>
  ));
};
