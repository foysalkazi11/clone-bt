import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import {
  faAddressBook,
  faStar,
  faClock,
  faWifi,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useState } from "react";
import styles from "./QuickContract.module.scss";
import { useQuery, useReactiveVar } from "@apollo/client";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { GET_ALL_RECENT_AND_FAVORITE_USER_LIST } from "@graphql/user.graphql";
import getUserName from "utils/string/userName";
import { userStatus } from "hooks/api/useActivitiyStatus";
import { useUser } from "context/Auth.context";
import TippyTooltip from "library/tippy";
import { UserPopupMenu } from "../User.component";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Modal from "@atomic/molecules/Modal/Modal.component";

// Import reusable navigation components
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationList,
  ContactNavigationItem,
} from "../QuickNavigation/components";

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
          <QuickContractContent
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
      content={opened ? <QuickContractContent /> : <></>}
      trigger="click"
      interactive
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

// Main QuickContract Content Component
const QuickContractContent = ({
  isMobileView = false,
  hideModal = () => {},
}: {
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

  const handleContactClick = (user: any) => {
    if (user?._id !== userId && !startConversationLoading) {
      startConversation([user?._id!]);
    }
  };

  return (
    <NavigationContainer>
      <NavigationHeader
        title="Quick Contact"
        icon={faAddressBook}
        showCloseButton={isMobileView}
        onClose={hideModal}
      />

      {/* Recent Contacts Section */}
      <NavigationSection title="Recent" icon={faClock}>
        <NavigationList>
          {loading ? (
            <Skeletons />
          ) : (
            recentAndFavoriteUserList?.recentUsers.map((user) => (
              <li key={user?._id}>
                <TippyTooltip
                  content={
                    user?._id === userId ? null : (
                      <UserPopupMenu userInfo={user} />
                    )
                  }
                  interactive={true}
                >
                  <ContactNavigationItem
                    avatarSrc={user?.image || ""}
                    status={status[user._id]?.online ? "online" : "offline"}
                    name={getUserName(user)}
                    isInMeet={status[user._id]?.isInMeet}
                    meetIcon={faWifi}
                    meetIconColor="var(--color-accepted)"
                    onClick={() => handleContactClick(user)}
                  />
                </TippyTooltip>
              </li>
            ))
          )}
        </NavigationList>
      </NavigationSection>

      {/* Favorite Contacts Section */}
      <NavigationSection title="Favorite" icon={faStar}>
        <NavigationList>
          {loading ? (
            <Skeletons />
          ) : (
            recentAndFavoriteUserList?.favoriteUsers.map((user) => (
              <li key={user?._id}>
                <TippyTooltip
                  content={
                    user?._id === userId ? null : (
                      <UserPopupMenu userInfo={user} />
                    )
                  }
                  interactive={true}
                >
                  <ContactNavigationItem
                    avatarSrc={user?.image || ""}
                    status={status[user._id] ? "online" : "offline"}
                    name={getUserName(user)}
                    isInMeet={status[user?._id]?.isInMeet}
                    meetIcon={faWifi}
                    meetIconColor="var(--color-accepted)"
                    onClick={() => handleContactClick(user)}
                  />
                </TippyTooltip>
              </li>
            ))
          )}
        </NavigationList>
      </NavigationSection>
    </NavigationContainer>
  );
};

// Skeleton Components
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
