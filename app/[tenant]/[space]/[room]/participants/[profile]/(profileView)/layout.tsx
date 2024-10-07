"use client";
import { useQuery, useReactiveVar } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Status from "@atomic/atoms/Status/Status.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { GET_USER } from "@graphql/user.graphql";
import { userStatus } from "hooks/api/useActivitiyStatus";
import useNavigation from "hooks/useNavigation";
import React, { Fragment, useCallback } from "react";
import routes from "routes";

import styles from "./layout.module.scss";
import Clock, { LocationAndTime } from "../../partials/Timezone.component";
import { useSpace } from "context/Space.context";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faCommentLines,
  faCameraWeb,
  faPhone,
  faPersonCircleCheck,
  faEllipsisV,
} from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import Post from "@atomic/molecules/Post/Post.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { GET_USER_SPECIFIC_POST } from "@graphql/participant.graphql";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import getUserName from "utils/string/userName";
import { useParams, usePathname } from "next/navigation";
import { GET_CONTENTS } from "@graphql/contents.graphql";
import ContentList from "@atomic/templates/contents/ContentList.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Menu from "@atomic/atoms/Menu/Menu.component";

interface PageProps {
  params: { profile: string; space: string; room: string };
}

const ProfileFeed = ({ params }: PageProps) => {
  const { space } = useSpace();
  const { latestPostAndContent, directMessage, location, directMeet } =
    space.hubSettingInfo!?.settings.profileVisibility;

  const pathname = usePathname();
  const navigation = useNavigation();
  const status = useReactiveVar(userStatus);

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
        />
        <div className={styles.summary}>
          <Avatar size={200} src={member?.image} />
          <div className={styles.summary__info}>
            <h3>
              <Status className="mr-10" online={status[member?._id!]} />
              {`${getUserName(member)}`}
            </h3>
            <div>
              <LocationAndTime
                location={member?.location || ""}
                timeZone={member?.timeZone || ""}
                containerStyle={{ fontSize: "1.4rem", marginRight: "1rem" }}
              />
              <Menu items={[{ title: "Mute", icon: faCameraWeb }]}>
                <IconButton icon={faEllipsisV} size={28} />
              </Menu>
            </div>
          </div>
          <div className={styles.summary__details}>
            {member?.phoneNumber && (
              <p className={styles.summary__details__text}>
                <FontAwesomeIcon icon={faPhone} className="mr-5" />
                {`${member?.phoneNumber}`}
              </p>
            )}
            {member?.title && (
              <p className={styles.summary__details__text}>
                <FontAwesomeIcon icon={faPersonCircleCheck} className="mr-5" />
                {`${capitalizeFirstLetter(member?.title?.toLowerCase() || "")}`}
              </p>
            )}
          </div>
          <menu className={styles.summary__menu}>
            {directMessage}
            {directMessage && (
              <Link
                href={navigation.toSpace({
                  page: routes.library.participants,
                  extension: [member?._id!, "message"],
                  queryParams: {
                    [SearchParams.MEMBER_NAME]: member?.displayName!,
                  },
                })}
              >
                <IconButton size={20} icon={faCommentLines} />
              </Link>
            )}
            {directMeet && (
              <Link
                href={navigation.toSpace({
                  page: routes.library.participants,
                  extension: [member?._id!, "meet"],
                  queryParams: {
                    [SearchParams.MEMBER_NAME]: member?.displayName!,
                  },
                })}
              >
                <IconButton size={20} icon={faCameraWeb} />
              </Link>
            )}
            {latestPostAndContent && (
              <Link
                className={styles.summary__menu_badge}
                href={navigation.toSpace({
                  page: routes.library.participants,
                  queryParams: { user: member?._id! },
                })}
              >
                {member?.postCount}
              </Link>
            )}
          </menu>
        </div>
        <h4 className={styles.divider}>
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
        </h4>
        <div className={styles.latestPostContainer}></div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ProfileFeed;
