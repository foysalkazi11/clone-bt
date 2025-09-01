import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton, {
  IconButtonProps,
} from "@atomic/ui/button/icon/IconButton.component";
import {
  faLocationDot,
  faStar,
  faClock,
  faWebcam,
} from "@fortawesome/pro-solid-svg-icons";
import Tippy from "@tippyjs/react";
import React, { useEffect, useState, useCallback } from "react";
import styles from "./QuickNavigation.module.scss";
import { useQuery } from "@apollo/client";
import { GET_ALL_RECENT_SPACES } from "@graphql/space.graphql";
import { SPACE_ICON } from "data/spaces";
import { EntityEnum } from "../../../../types/server/graphql";
import { faDoorOpen, faTimes } from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import { useTenant } from "context/Tenant.context";
import routes from "routes";
import { GET_ALL_FAVOURITES } from "@graphql/component/Favourite.graphql";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useMeetup } from "@av-meetup-react/contexts/meetup/use-meetup";
import { useParams, useRouter } from "next/navigation";
import { MyActiveMeetupResponse } from "@av-meetup-core/types";
import { AVMeetupType } from "@av-meetup-core/enums/meetup-type";
import { meetIcon } from "utils/meetup/meetupFilter";
import { useChangeMeetupPermalinkTitle } from "hooks/interface/meet/useChangeMeetupPermalinkTitle";
import useJoinMeetup from "app/[tenant]/[space]/[room]/@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";
import notification from "library/notification";
import useNavigation from "hooks/useNavigation";
import { useMeetupContext } from "context/Meetup.context";
import { faRecordVinyl, faXmark } from "@fortawesome/pro-regular-svg-icons";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useSecureNavigation } from "hooks/interface/useSecureNavigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { slugToTitle } from "utils/string/slugToTitle";

const QuickNavigation = ({
  iconButtonProps,
}: {
  iconButtonProps?: IconButtonProps;
}) => {
  const [opened, setOpened] = useState(false);
  const isMd = useMediaQuery("md");
  const [showNavigation, setShowNavigation] = useState(false);

  if (isMd) {
    return (
      <>
        <Modal
          width="37.5000rem"
          close={false}
          show={showNavigation}
          hideModal={() => setShowNavigation(false)}
        >
          <Drawer
            containerStyle={{ boxShadow: "none" }}
            isMobileView={true}
            hideModal={() => setShowNavigation(false)}
          />
        </Modal>
        <IconButton
          icon={faLocationDot}
          variant="outline"
          className="mr-4"
          active={opened}
          onClick={() => {
            setShowNavigation(true);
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
        icon={faLocationDot}
        variant="outline"
        className="mr-4"
        active={opened}
        onClick={() => setOpened((prev) => !prev)}
        {...iconButtonProps}
      />
    </Tippy>
  );
};

export default QuickNavigation;

const Drawer = ({
  containerStyle = {},
  isMobileView = false,
  hideModal = () => {},
}: {
  containerStyle?: React.CSSProperties;
  isMobileView?: boolean;
  hideModal?: () => void;
}) => {
  const { slug: tenant } = useTenant();
  const { space, room, meetup } = useParams();
  const spaceId = (space as string) || "";
  const roomId = (room as string) !== "room" ? (room as string) : "";
  const meetupId = (meetup as string) !== "meetup" ? (meetup as string) : "";

  const { service, actions, state } = useMeetup();
  const navigate = useNavigation();
  const router = useRouter();
  const changeMeetupPermalinkTitle = useChangeMeetupPermalinkTitle();
  const { updateUserMeetupStatus, switchingMeetup } = useMeetupContext();
  const [currentJoinMeetup, setCurrentJoinMeetup] = useState<string>("");
  const [getMyActiveMeetupsLoading, setGetMyActiveMeetupsLoading] =
    useState(false);
  const {
    handleJoinMeet: handleJoinMeetup,
    loading: meetupJoinLoading,
    handleRedirect,
  } = useJoinMeetup();
  const { navigateWithAccessCheck, isNavigating } = useSecureNavigation();

  const handleKickTheMeetupParticipant = useCallback(
    async (meetupId: string) => {
      if (!meetupId) return notification("error", "No meetup found !!!");
      if (!service) return notification("error", "Service not found !!!");
      setCurrentJoinMeetup(meetupId);
      try {
        const response = await service?.kickTheMeetupParticipant(meetupId);
        console.log({ response });
        setCurrentJoinMeetup("");
        notification("success", "Left the meetup successfully !!!");
        if (meetup === meetupId) {
          handleRedirect();
        }
      } catch (error) {
        console.error(error);
        setCurrentJoinMeetup("");
        notification("error", "Failed to leave the meetup !!!");
      }
    },
    [service],
  );

  const handleGetMyActiveMeetups = useCallback(async () => {
    try {
      setGetMyActiveMeetupsLoading(true);
      const myActiveMeetups = await service?.getMyActiveMeetups(
        spaceId,
        roomId,
      );
      console.log({ myActiveMeetups });
      switchingMeetup.setMyActiveMeetups(myActiveMeetups || []);
      setGetMyActiveMeetupsLoading(false);
    } catch (error) {
      console.error(error);
      setGetMyActiveMeetupsLoading(false);
    }
  }, [service, spaceId, roomId, switchingMeetup]);

  const handleJoinMeet = async (meetup: MyActiveMeetupResponse) => {
    const joinMeetupId = meetup.id;
    const meetupSpaceId = meetup.spaceId || spaceId;
    const meetupRoomId = meetup.roomId;
    const isActiveMeetup = joinMeetupId === state.meetupId;

    if (!joinMeetupId) return notification("error", "No meetup found !!!");
    // Construct the target route
    let streamRoute = "";
    streamRoute = `/${tenant}/${meetupSpaceId}/${routes.library.meetups}/${joinMeetupId}/${routes.library.stream}`;
    if (meetupRoomId) {
      streamRoute = `/${tenant}/${meetupSpaceId}/${routes.library.rooms}/${meetupRoomId}/${routes.library.meetups}/${joinMeetupId}/${routes.library.stream}`;
    }

    try {
      if (isActiveMeetup) {
        return router.push(streamRoute);
      }
      setCurrentJoinMeetup(joinMeetupId);
      switchingMeetup.setIsSwitching(true);
      await actions?.pause(true);
      await handleJoinMeetup(joinMeetupId);
      console.log("Called after join meetup");

      // updateUserMeetupStatus({ isPreviewed: true, isJoined: true });
      setCurrentJoinMeetup("");
      router.push(streamRoute);
    } catch (error) {
      setCurrentJoinMeetup("");
      notification("error", "Failed to join meetup !!!");
      console.log(error);
    } finally {
      switchingMeetup.setIsSwitching(false);
    }
  };

  useEffect(() => {
    handleGetMyActiveMeetups();
  }, []);
  const { data: recent, loading: recentsLoading } = useQuery(
    GET_ALL_RECENT_SPACES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "cache-and-network",
    },
  );
  const { data: favourites, loading: favouritesLoading } = useQuery(
    GET_ALL_FAVOURITES,
    {
      variables: {
        input: {
          limit: 8,
          page: 1,
        },
      },
      fetchPolicy: "cache-and-network",
    },
  );

  const loading = recentsLoading || favouritesLoading;
  return (
    <section className={styles.drawer} style={containerStyle}>
      <header className={styles.drawer__header}>
        <div className="flex items-center">
          <Icon icon={faLocationDot} size={21} />
          <h2>Quick Nav</h2>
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
      {switchingMeetup.myActiveMeetups.length > 0 && (
        <h3 className={styles.drawer__title}>
          Active Meetups <Icon icon={faWebcam} />
        </h3>
      )}
      <ul className={["mt-2", styles.drawer__menu].join(" ")}>
        {getMyActiveMeetupsLoading ? (
          <SkeletonsMyActiveMeetups />
        ) : (
          switchingMeetup.myActiveMeetups.map((meetup) => (
            <li key={meetup.id}>
              <div
                className={`flex items-center gap-2 justify-between  ${
                  currentJoinMeetup === meetup.id
                    ? "cursor-not-allowed opacity-50"
                    : ""
                }`}
                //href={`/${tenant}/${meetup.spaceId}/${routes.library.meetups}/${meetup.id}/${routes.library.stream}`}
                //onClick={() => handleJoinMeet(meetup)}
              >
                <div
                  className="flex items-center gap-2 cursor-pointer"
                  onClick={() => handleJoinMeet(meetup)}
                >
                  <Icon
                    size={16}
                    icon={meetIcon(meetup.type as AVMeetupType)}
                    color="primary"
                  />{" "}
                  <span className="w-[150px] truncate">
                    {meetup?.type === AVMeetupType.Permalink
                      ? changeMeetupPermalinkTitle(
                          meetup?.title,
                          slugToTitle(meetup.spaceId as string),
                          slugToTitle(meetup.roomId as string),
                        )
                      : meetup?.title}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  {currentJoinMeetup === meetup.id ? (
                    <Spinner size={16} variant="primary" />
                  ) : (
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon
                        icon={faRecordVinyl}
                        style={{
                          color: meetup?.isPaused
                            ? "var(--color-pending)"
                            : "var(--color-accepted)",
                        }}

                        // size={16}
                      />
                      <FontAwesomeIcon
                        icon={faXmark}
                        style={{ color: "var(--color-default)" }}
                        // size={16}
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleKickTheMeetupParticipant(meetup.id || "");
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))
        )}
      </ul>

      <ul className={["mt-2", styles.drawer__menu].join(" ")}>
        <li style={{ fontWeight: 500 }}>
          <Link href={`/${tenant}/map`}>
            <Icon icon={faDoorOpen} size={20} />
            Spaces Map
          </Link>
        </li>
      </ul>
      <h3 className={styles.drawer__title}>
        Recent <Icon icon={faClock} />
      </h3>
      <ul className={styles.drawer__menu}>
        {loading ? (
          <Skeletons />
        ) : (
          recent?.getAllRecentEntities.spaces.map((space) => {
            const isRoom = space.entityType === EntityEnum.Room;
            const url = isRoom
              ? `/${tenant}/${space.space?.slug}/${routes.library.rooms}/${space.slug}/${routes.library.participants}`
              : `/${tenant}/${space.slug}/${routes.library.participants}`;
            return (
              <li key={space._id}>
                <Link href={url}>
                  <Icon
                    className={styles.link__icon}
                    icon={isRoom ? faDoorOpen : SPACE_ICON[space.spaceType!]}
                    size={20}
                  />
                  {space.name}
                </Link>
              </li>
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
          favourites?.getAllFavoriteEntities.entities.map((space) => (
            <li key={space._id}>
              <Icon
                className={styles.link__icon}
                icon={
                  space.entityType === EntityEnum.Room
                    ? faDoorOpen
                    : SPACE_ICON[space.spaceType!]
                }
                size={20}
              />
              {space.name}
            </li>
          ))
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
const SkeletonsMyActiveMeetups = () => {
  return [1, 2].map((num) => (
    <div key={num} className={styles.linkSkeleton}>
      <Skeleton width={25} height={25} className={styles.linkSkeleton__icon} />
      <div className={styles.linkSkeleton__content}>
        <Skeleton height={25} width={"100%"} />
      </div>
    </div>
  ));
};
