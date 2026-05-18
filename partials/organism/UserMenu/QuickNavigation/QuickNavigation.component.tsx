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
import useJoinMeetup from "app/[tenant]/[space]/[room]/@center/meetups/[meetup]/[...catchAll]/partials/hooks/useJoinMeetup";
import notification from "library/notification";
import { useMeetupContext } from "context/Meetup.context";
import { useUser } from "context/Auth.context";

// Import reusable navigation components
import {
  NavigationContainer,
  NavigationHeader,
  NavigationSection,
  NavigationItem,
  NavigationList,
  MeetupNavigationItem,
} from "./components";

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
          <QuickNavigationContent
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
      content={opened ? <QuickNavigationContent /> : <></>}
      trigger="click"
      interactive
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

// Main Navigation Content Component
const QuickNavigationContent = ({
  isMobileView = false,
  hideModal = () => {},
}: {
  isMobileView?: boolean;
  hideModal?: () => void;
}) => {
  const { slug: tenant } = useTenant();
  const { space, room, meetup } = useParams();
  const spaceId = (space as string) || "";
  const roomId = (room as string) !== "room" ? (room as string) : "";
  const { service, actions, state } = useMeetup();
  const router = useRouter();

  const { switchingMeetup } = useMeetupContext();
  const { id: userId } = useUser();
  const [currentJoinMeetup, setCurrentJoinMeetup] = useState<string>("");
  const [getMyActiveMeetupsLoading, setGetMyActiveMeetupsLoading] =
    useState(false);
  const {
    handleJoinMeet: handleJoinMeetup,
    loading: meetupJoinLoading,
    handleRedirect,
  } = useJoinMeetup();

  const changePermalinkTitle = useCallback(
    (
      meetupTitle: string,
      spaceUnderMeetup?: string,
      roomUnderMeetup?: string,
    ) => {
      let title = meetupTitle?.split("-")[0] || "Instant Meeting";
      if (roomUnderMeetup) {
        title = `${roomUnderMeetup} - ${title}`;
      } else {
        title = `${spaceUnderMeetup} - ${title}`;
      }
      return title;
    },
    [],
  );

  const handleKickTheMeetupParticipant = useCallback(
    async (meetupId: string) => {
      if (!meetupId) return notification("error", "No meetup found !!!");
      if (!service) return notification("error", "Service not found !!!");
      setCurrentJoinMeetup(meetupId);
      try {
        const ok = await service.kickTheMeetupParticipant({
          meetupId,
          ...(userId ? { userId } : {}),
        });
        setCurrentJoinMeetup("");
        if (!ok) {
          return notification("error", "Failed to leave the meetup !!!");
        }
        notification("success", "Left the meetup successfully !!!");
        if (state.meetupId === meetupId) {
          handleRedirect();
        }
      } catch (error) {
        console.error(error);
        setCurrentJoinMeetup("");
        notification("error", "Failed to leave the meetup !!!");
      }
    },
    [service, userId, state.meetupId, handleRedirect],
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
    <NavigationContainer>
      <NavigationHeader
        title="Quick Nav"
        icon={faLocationDot}
        showCloseButton={isMobileView}
        onClose={hideModal}
      />

      {/* Active Meetups Section */}
      {switchingMeetup.myActiveMeetups.length > 0 && (
        <NavigationSection title="Active Meetups" icon={faWebcam}>
          <NavigationList spacing="tight">
            {getMyActiveMeetupsLoading ? (
              <SkeletonsMyActiveMeetups />
            ) : (
              switchingMeetup.myActiveMeetups.map((meetup) => (
                <li key={meetup.id}>
                  <MeetupNavigationItem
                    icon={meetIcon(meetup.type as AVMeetupType)}
                    title={
                      meetup?.type === AVMeetupType.Permalink
                        ? changePermalinkTitle(
                            meetup?.title,
                            meetup.spaceName,
                            meetup.roomName,
                          )
                        : meetup?.title
                    }
                    isPaused={meetup?.isPaused || false}
                    isActive={meetup.id === state.meetupId}
                    loading={currentJoinMeetup === meetup.id}
                    onJoin={() => handleJoinMeet(meetup)}
                    onLeave={() =>
                      handleKickTheMeetupParticipant(meetup.id || "")
                    }
                  />
                </li>
              ))
            )}
          </NavigationList>
        </NavigationSection>
      )}

      {/* Spaces Map Section */}
      <NavigationSection
        title="Quick Access"
        icon={faDoorOpen}
        showTitle={false}
      >
        <NavigationList spacing="tight">
          <li>
            <NavigationItem icon={faDoorOpen} href={`/${tenant}/map`}>
              Spaces Map
            </NavigationItem>
          </li>
        </NavigationList>
      </NavigationSection>

      {/* Recent Spaces Section */}
      <NavigationSection title="Recent" icon={faClock}>
        <NavigationList>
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
                  <NavigationItem
                    icon={isRoom ? faDoorOpen : SPACE_ICON[space.spaceType!]}
                    href={url}
                  >
                    {space.name}
                  </NavigationItem>
                </li>
              );
            })
          )}
        </NavigationList>
      </NavigationSection>

      {/* Favorites Section */}
      <NavigationSection title="Favorite" icon={faStar}>
        <NavigationList>
          {loading ? (
            <Skeletons />
          ) : (
            favourites?.getAllFavoriteEntities.entities.map((space) => (
              <li key={space._id}>
                <NavigationItem
                  icon={
                    space.entityType === EntityEnum.Room
                      ? faDoorOpen
                      : SPACE_ICON[space.spaceType!]
                  }
                >
                  {space.name}
                </NavigationItem>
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
