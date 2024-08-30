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
} from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import { GET_SPACE_MESSAGES } from "@graphql/thread.graphql";
import Post from "@atomic/molecules/Post/Post.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { GET_USER_SPECIFIC_POST } from "@graphql/participant.graphql";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import getUserName from "utils/string/userName";
import { usePathname } from "next/navigation";

interface PageProps {
  params: { profile: string; space: string };
}
const ProfileFeed = ({ params }: PageProps) => {
  const { space } = useSpace();
  const { chatHistory, directMessage, location, meetCall } =
    space.participantsSettings;

  const pathname = usePathname();
  const navigation = useNavigation();
  const status = useReactiveVar(userStatus);

  const { data: user } = useQuery(GET_USER, {
    variables: { userId: params.profile },
    skip: !params.profile,
  });
  const { data, fetchMore } = useQuery(GET_USER_SPECIFIC_POST, {
    variables: { nextToken: "", space: params.space, user: params.profile },
  });

  const handleFetch = useCallback(async () => {
    if (data?.listSingleUserMessages?.nextToken !== "") {
      fetchMore({
        variables: {
          nextToken: data?.listSingleUserMessages?.nextToken,
        },
      });
    }
  }, [data?.listSingleUserMessages?.nextToken, fetchMore]);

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
            <LocationAndTime
              location={member?.location || ""}
              timeZone={member?.timeZone || ""}
              containerStyle={{ fontSize: "1.4rem" }}
            />
          </div>
          <div className={styles.summary__info}>
            {member?.phoneNumber && (
              <p className={styles.summary__info__text}>
                <FontAwesomeIcon icon={faPhone} className="mr-5" />
                {`${member?.phoneNumber}`}
              </p>
            )}
            {member?.title && (
              <p className={styles.summary__info__text}>
                <FontAwesomeIcon icon={faPersonCircleCheck} className="mr-5" />
                {`${capitalizeFirstLetter(member?.title?.toLowerCase() || "")}`}
              </p>
            )}
          </div>
          <menu className={styles.summary__menu}>
            {space.participantsSettings.directMessage}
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
            {meetCall && (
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
            {chatHistory && (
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
        <h4 className={styles.divider}>Latest Posts</h4>
        <div className={styles.latestPostContainer}>
          {data?.listSingleUserMessages.items.map((post) => (
            <Link
              key={post._id}
              href={navigation.toSpace({
                spaceType: post.spaceInfo?.spaceType,
                space: post.spaceInfo?.slug,
                page: routes.library.participants,
                extension: [member?._id!],
                queryParams: { [SearchParams.MESSAGE_POINTER]: post._id! },
              })}
            >
              <Post {...post} hasActions={false} />
            </Link>
          ))}
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ProfileFeed;
