"use client";
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Status from "@atomic/atoms/Status/Status.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { GET_USER } from "@graphql/user.graphql";
import { userStatus } from "hooks/api/useActivitiyStatus";
import useNavigation from "hooks/useNavigation";
import React, { Fragment, useCallback } from "react";
import routes from "routes";
import styles from "./index.module.scss";
import { useSpace } from "context/Space.context";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faCommentLines,
  faCameraWeb,
  faPhone,
  faPersonCircleCheck,
  faEllipsisV,
  faCommentSlash,
  faIdBadge,
} from "@fortawesome/pro-light-svg-icons";
import { faStar } from "@fortawesome/pro-regular-svg-icons";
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
import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import {
  Favorite_A_USER,
  GET_USER_MUTE_AND_FAVORITE_STATUS,
  GET_USER_MUTE_STATUS,
  MUTE_A_USER,
} from "@graphql/mute.graphql";
import { useMuteStatus } from "context/Mute.context";
import notification from "library/notification";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useToCreateOneToOneMeetup } from "hooks/api/meetup/useToCreateNewMeetup";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useUser } from "context/Auth.context";
import { LocationAndTime } from "@atomic/pages/participants/partials/Timezone.component";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import TippyTooltip from "library/tippy";

export interface PageProps {
  params: { profile: string; space: string; room: string };
}

const ProfileFeed = ({ params }: PageProps) => {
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
  const { data: userMuteAndFavoriteStatus } = useQuery(
    GET_USER_MUTE_AND_FAVORITE_STATUS,
    {
      variables: { userId: params.profile },
    },
  );

  const [toggleMuteUser] = useMutation(MUTE_A_USER);
  const [toggleFavoriteUser] = useMutation(Favorite_A_USER);
  const { updateMuteStatus } = useMuteStatus();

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

  const userCurrentStatus =
    userMuteAndFavoriteStatus?.getUserMuteAndFavoriteStatus;

  //handle mute media
  const handleToggleMuteUser = useCallback(
    async (userId: string) => {
      try {
        await toggleMuteUser({
          variables: { userId },

          update: (cache, result) => {
            if (result.data?.muteAUser === undefined) return;
            cache.updateQuery(
              {
                query: GET_USER_MUTE_AND_FAVORITE_STATUS,
                variables: { userId },
              },
              (preCache) => {
                if (!preCache) return;
                return {
                  getUserMuteAndFavoriteStatus: {
                    ...preCache?.getUserMuteAndFavoriteStatus,
                    isMuted: Boolean(result.data?.muteAUser),
                  },
                };
              },
            );
            updateMuteStatus("muteUserList", userId, result.data?.muteAUser);
          },
        });
        notification(
          "success",
          ` ${userCurrentStatus?.isMuted ? "UnMute" : "Mute"} successfully`,
        );
      } catch (error: any) {
        console.log(error);
        notification(
          "error",
          `${userCurrentStatus?.isMuted ? "UnMute" : "Mute"} failed. ${error?.message}`,
        );
      }
    },
    [toggleMuteUser, userCurrentStatus?.isMuted, updateMuteStatus],
  );
  //handle mute media
  const handleToggleFavoriteUser = useCallback(
    async (userId: string) => {
      try {
        await toggleFavoriteUser({
          variables: { userId },

          update: (cache, result) => {
            if (result.data?.addAUserToFavorite === undefined) return;
            cache.updateQuery(
              {
                query: GET_USER_MUTE_AND_FAVORITE_STATUS,
                variables: { userId },
              },
              (preCache) => {
                if (!preCache) return;
                return {
                  getUserMuteAndFavoriteStatus: {
                    ...preCache?.getUserMuteAndFavoriteStatus,
                    isFavorite: Boolean(result.data?.addAUserToFavorite),
                  },
                };
              },
            );
          },
        });
        notification("success", ` Status update successfully`);
      } catch (error: any) {
        console.log(error);
        notification("error", `Failed to update status ${error?.message}`);
      }
    },
    [toggleFavoriteUser],
  );

  // mute menu
  const menus: TMenu[] = React.useMemo(() => {
    return [
      {
        title: `${userCurrentStatus?.isMuted ? "UnMute" : "Mute"} User`,
        icon: faCommentSlash,
        handler: () => handleToggleMuteUser(params.profile),
        isSelected: userCurrentStatus?.isMuted,
      },
      {
        title: `Favorite`,
        icon: faStar,
        handler: () => handleToggleFavoriteUser(params.profile),
        isSelected: userCurrentStatus?.isFavorite,
      },
    ];
  }, [
    userCurrentStatus?.isMuted,
    userCurrentStatus?.isFavorite,
    handleToggleMuteUser,
    params.profile,
    handleToggleFavoriteUser,
  ]);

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
          <Avatar size={200} src={member?.image} />
          <div className={styles.summary__info}>
            <h3>
              <Status className="mr-2" online={status[member?._id!]} />
              {`${getUserName(member)}`}
            </h3>
            <div>
              <LocationAndTime
                location={member?.location || ""}
                timeZone={member?.timeZone || ""}
                containerStyle={{
                  fontSize: "0.8750rem",
                  marginRight: "0.6250rem",
                }}
              />
              {/* <Menu items={[{ title: "Mute", icon: faCameraWeb }]}>
                <IconButton icon={faEllipsisV} size={28} />
              </Menu> */}
            </div>
          </div>
          <div className={styles.summary__details}>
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
              {/* {latestPostAndContent && (
                <Link
                  className={styles.summary__menu_badge}
                  href={navigation.toSpace({
                    page: routes.library.participants,
                    queryParams: { user: member?._id! },
                  })}
                >
                  {member?.postCount}
                </Link>
              )} */}
            </menu>
            <div className="flex items-center gap-5">
              {member?.phoneNumber && (
                <p className={styles.summary__details__text}>
                  <FontAwesomeIcon icon={faPhone} className="mr-1" />
                  {`${member?.phoneNumber}`}
                </p>
              )}
              {member?.title && (
                <p className={styles.summary__details__text}>
                  <FontAwesomeIcon icon={faIdBadge} className="mr-1" />
                  {`${capitalizeFirstLetter(member?.title?.toLowerCase() || "")}`}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className={styles.divider}>
          <Tabs
            centered
            ariaLabel="Latest Data from Participants"
            tabs={[
              {
                label: "Posts",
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
                content: (
                  <ContentList
                    loading={loading}
                    observer={observer}
                    contents={contents?.listUserFileBundle.mediaData ?? []}
                    contentFrom="pageContent"
                  />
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
