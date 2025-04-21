"use client";
import { useQuery, useReactiveVar } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Status from "@atomic/atoms/Status/Status.component";
import Actionbar, {
  ActionbarProps,
} from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { GET_USER } from "@graphql/user.graphql";
import { userStatus } from "hooks/api/useActivitiyStatus";
import useNavigation from "hooks/useNavigation";
import React, { Fragment, useCallback } from "react";
import routes from "routes";
import styles from "./index.module.scss";
import { useSpace } from "context/Space.context";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faCommentLines,
  faCameraWeb,
  faPersonCircleCheck,
  faEllipsisV,
  faCommentSlash,
  faIdBadge,
  faHeadphones,
  faWifi,
} from "@fortawesome/pro-light-svg-icons";
import {
  faBookUser,
  faLayerGroup,
  faMessages,
  faStar,
} from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import Post from "@atomic/molecules/Post/Post.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { GET_USER_SPECIFIC_POST } from "@graphql/participant.graphql";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import getUserName from "utils/string/userName";
import { GET_CONTENTS } from "@graphql/contents.graphql";
import ContentList from "@atomic/templates/contents/ContentList.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

import Menu from "@atomic/ui/button/menu/Menu.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useToCreateOneToOneMeetup } from "hooks/api/meetup/useToCreateNewMeetup";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useUser } from "context/Auth.context";
import { LocationAndTime } from "@atomic/pages/participants/partials/Timezone.component";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import TippyTooltip from "library/tippy";
import { useUserMuteFavorite } from "hooks/api/user/useUserMuteFavorite";
import {
  faEnvelope,
  faPhone,
  faLayerGroup as faLayerGroupSolid,
  faMessages as faMessagesSolid,
  faBookUser as faBookUserSolid,
} from "@fortawesome/pro-solid-svg-icons";
import { formatPhoneNumber } from "utils/string/formatePhoneNumber";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { SpaceCardSmall } from "@atomic/organism/Cards/RecentSpace/Community.component";
import { useParams } from "next/navigation";
import { GET_SHARED_SPACES } from "@graphql/space.graphql";
import createNumArray from "utils/arrar/createNumArray";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

export interface ProfileFeedProps {
  params: { profile: string; space: string; room: string };
  actionBarProps?: ActionbarProps;
}

const ProfileFeed = ({ params, actionBarProps = {} }: ProfileFeedProps) => {
  const { space } = useSpace();
  const { latestPostAndContent, directMessage, location, directMeet } =
    space.hubSettingInfo!?.settings.profileVisibility;
  const { id: userId } = useUser();

  const navigation = useNavigation();
  const { startConversation, loading: startConversationLoading } =
    useStartConversation();
  const status = useReactiveVar(userStatus);
  // const { data: userMuteStatus } = useQuery(GET_USER_MUTE_STATUS, {
  //   variables: { userId: params.profile },
  // });

  const { data: user } = useQuery(GET_USER, {
    variables: { userId: params.profile },
    skip: !params.profile,
  });
  const { data: posts, fetchMore: fetchMorePosts } = useQuery(
    GET_USER_SPECIFIC_POST,
    {
      variables: { nextToken: "", space: params.space, user: params.profile },
    },
  );
  const { userMuteFavoriteStatus: userCurrentStatus, menus } =
    useUserMuteFavorite(params.profile);

  const {
    data: contents,
    loading,
    fetchMore: fetchMoreContents,
  } = useQuery(GET_CONTENTS, {
    variables: {
      space: space.slug,
      room: params.room !== "room" ? params.room : "",
      limit: 5,
      userId: user?.getUserInfo._id,
      nextToken: "",
    },
  });
  const { handleCreateOneToOneMeetup, crateMeetupLoading } =
    useToCreateOneToOneMeetup();

  const onFetchMorePost = useCallback(async () => {
    if (posts?.listSingleUserMessages?.nextToken !== "") {
      fetchMorePosts({
        variables: {
          nextToken: posts?.listSingleUserMessages?.nextToken,
        },
      });
    }
  }, [posts?.listSingleUserMessages?.nextToken, fetchMorePosts]);

  const onFetchMoreContent = () => {
    if (loading || !contents) return;
    const hasMoreData = contents.listUserFileBundle.nextToken !== "";
    if (contents.listUserFileBundle && hasMoreData) {
      fetchMoreContents({
        variables: {
          nextToken: contents.listUserFileBundle.nextToken,
        },
      });
    }
  };

  const observer = useIntersectionObserver(onFetchMoreContent);

  const member = user?.getUserInfo;
  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar
          title="Participant"
          onBack={() =>
            navigation.toSpace({ page: routes.library.participants })
          }
          titleSuffix={
            <div className="flex items-center ">
              {userCurrentStatus?.isMuted && (
                <Icon icon={faCommentSlash} size={20} className="ml-2" />
              )}
              {userCurrentStatus?.isFavorite && (
                <Icon icon={faStar} size={20} className="ml-2" />
              )}
            </div>
          }
          {...actionBarProps}
        >
          <div className="flex items-center gap-2">
            <Menu placement="bottom" items={menus}>
              <IconButton
                variant="fade"
                icon={faEllipsisV}
                className="pointer"
                size={30}
              />
            </Menu>
          </div>
        </Actionbar>
        <div className={styles.summary}>
          <Avatar
            size={200}
            src={member?.image}
            status={status[member?._id!]?.online ? "online" : "offline"}
            statusPosition="top-right"
            indicatorSize="regular"
          />
          <div className="-m-5 z-10 flex justify-center flex-col items-center pb-6">
            <h3 className="px-5 py-[2px] bg-primary rounded-[4px] text-[21px] text-white">{`${getUserName(member)}`}</h3>
            <span className="text-[18px] text-[var(--foreground-dark)]">
              {member?.title}
            </span>
          </div>
          <div className={styles.summary__info}>
            <div className="flex items-center ">
              <LocationAndTime
                location={member?.location || ""}
                timeZone={member?.timeZone || ""}
                containerStyle={{
                  fontSize: "0.8750rem",
                  marginRight: "0.6250rem",
                }}
              />
              <Icon
                icon={faWifi}
                color={
                  status[member?._id || ""]?.isInMeet
                    ? "var(--color-accepted)"
                    : undefined
                }
                className="rotate-45"
              />
              {/* <Menu items={[{ title: "Mute", icon: faCameraWeb }]}>
                <IconButton icon={faEllipsisV} size={28} />
              </Menu> */}
            </div>
            {/* <h3>
              <Status className="mr-2" online={status[member?._id!]} />
              {`${getUserName(member)}`}
            </h3> */}
            <menu className={styles.summary__menu}>
              {directMessage &&
                (startConversationLoading ? (
                  <Spinner size={15} variant="primary" />
                ) : (
                  <TippyTooltip content="DM Message">
                    <IconButton
                      size={20}
                      onClick={() => {
                        params?.profile !== userId &&
                          startConversation([member?._id!]);
                      }}
                      icon={faCommentLines}
                    />
                  </TippyTooltip>
                ))}
              {directMeet &&
                params?.profile !== userId &&
                // <Link
                //   href={navigation.toSpace({
                //     page: routes.library.participants,
                //     extension: [member?._id!, "meet"],
                //     queryParams: {
                //       [SearchParams.MEMBER_NAME]: member?.displayName!,
                //     },
                //   })}
                // >  </Link>
                (crateMeetupLoading ? (
                  <Spinner size={20} variant="primary" />
                ) : (
                  <TippyTooltip content="DM Meet">
                    <IconButton
                      onClick={() => handleCreateOneToOneMeetup(member)}
                      size={20}
                      icon={faCameraWeb}
                    />
                  </TippyTooltip>
                ))}
              {directMeet && params?.profile !== userId && (
                <TippyTooltip content="DM Call">
                  <IconButton
                    onClick={() => handleCreateOneToOneMeetup(member)}
                    size={20}
                    icon={faHeadphones}
                  />
                </TippyTooltip>
              )}
            </menu>
          </div>
          <div className={styles.summary__details}>
            {member?.phoneNumber && (
              <p className={styles.summary__details__text}>
                <span className="mr-2 p-1 bg-[var(--background)] rounded-md">
                  <FontAwesomeIcon icon={faPhone} />
                </span>
                <a
                  href={`tel:${member.phoneNumber}`}
                  className="hover:text-[var(--primary)] transition-colors"
                >
                  {formatPhoneNumber(member.phoneNumber)}
                </a>
              </p>
            )}

            {member?.email && (
              <p className={styles.summary__details__text}>
                <span className="mr-2 p-1 bg-[var(--background)] rounded-md">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <a
                  href={`mailto:${member.email}`}
                  className="hover:text-[var(--primary)] transition-colors"
                >
                  {member.email}
                </a>
              </p>
            )}
          </div>
        </div>
        <div className={styles.divider}>
          <Tabs
            ariaLabel="Latest Data from Participants"
            tabs={[
              {
                label: "Posts",
                icon: faMessages,
                activeIcon: faMessagesSolid,
                content: (
                  <div className={styles.latestPostContainer}>
                    {posts?.listSingleUserMessages.items.map((post) => (
                      <Link
                        key={post._id}
                        href={navigation.toSpace({
                          spaceType: post.spaceInfo?.spaceType,
                          space: post.spaceInfo?.slug,
                          page: routes.library.participants,
                          extension: [member?._id!],
                          queryParams: {
                            [SearchParams.MESSAGE_POINTER]: post._id!,
                          },
                        })}
                      >
                        <Post {...post} hasActions={false} />
                      </Link>
                    ))}
                  </div>
                ),
              },
              {
                label: "Content",
                icon: faLayerGroup,
                activeIcon: faLayerGroupSolid,
                content: (
                  <ContentList
                    loading={loading}
                    observer={observer}
                    contents={contents?.listUserFileBundle.mediaData ?? []}
                    contentFrom="pageContent"
                    containerClassName="grid grid-cols-2 2xl:grid-cols-3 gap-4 p-4"
                  />
                ),
              },
              {
                label: "Bio",
                icon: faBookUser,
                activeIcon: faBookUserSolid,
                content: (
                  <div className="p-4">
                    <p className="text-left">{member?.description}</p>
                  </div>
                ),
              },
              {
                label: "Spaces",
                icon: faBtHub,
                content: (
                  <div className="p-4">
                    <SharedSpaces />
                  </div>
                ),
              },
            ]}
          />
        </div>
        <div className={styles.latestPostContainer}></div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ProfileFeed;
// Create a proper entity object
const mockEntity = {
  _id: "1",
  name: "Shared Space",
  slug: "shared-space",
  // Add other required properties if needed
};

const SharedSpaces = () => {
  const params = useParams();
  const profileUserId = params?.profile || "";
  const { data, loading } = useQuery(GET_SHARED_SPACES, {
    variables: { input: { userId: profileUserId as string } },
  });
  // console.log({ data });
  // const sharedSpace = data?.getSharedSpaces;

  return (
    <div className="w-full flex flex-col justify-start">
      <span className="w-full text-left">
        {data?.getSharedSpaces.total} Shared Space
      </span>
      <div className="pt-4 grid grid-cols-2 lg:grid-cols-3 gap-4">
        {loading &&
          createNumArray(6).map((arr) => <Skeleton key={arr} height={80} />)}
        {data?.getSharedSpaces?.spaces?.map((space) => {
          return <SpaceCardSmall key={space?._id} entity={space} />;
        })}
      </div>
    </div>
  );
};
