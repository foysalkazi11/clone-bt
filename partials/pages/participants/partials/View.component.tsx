import React from "react";
import styles from "./View.module.scss";

import {
  faCameraWeb,
  faCommentLines,
  faLocation,
  faLocationDot,
} from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Link from "next/link";
import { useSpace } from "context/Space.context";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Status from "@atomic/atoms/Status/Status.component";
import { LocationAndTime } from "./Timezone.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import getUserName from "utils/string/userName";
import { useUser } from "context/Auth.context";
import { useToCreateOneToOneMeetup } from "hooks/api/meetup/useToCreateNewMeetup";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import TippyTooltip from "library/tippy";
import { UserPopupMenu } from "@atomic/organism/UserMenu/User.component";
import { faWifi } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useParams } from "next/navigation";

interface IParticipants extends Member {
  onlineStatus: {
    [key: string]: {
      isInMeet: boolean;
      online: boolean;
    };
  };
  postCount?: number | null | undefined;
  ref?: (node: HTMLLIElement) => void;
}

export const Grid = (props: IParticipants) => {
  const { ref, postCount, onlineStatus, ...member } = props;
  const navigation = useNavigation();
  const { space } = useSpace();
  const { id: userId } = useUser();
  const { latestPostAndContent, directMessage, directMeet } =
    space.hubSettingInfo!?.settings.profileVisibility;
  const isMobile = useMediaQuery("md");
  const params = useParams();

  return (
    <article ref={ref} className={styles.member}>
      <figure className={styles.member__main}>
        <TippyTooltip
          content={<UserPopupMenu userInfo={member} />}
          interactive={true}
        >
          <Link
            href={navigation.toSpace(
              params?.chat
                ? {
                    page: routes.library.messages,
                    extension: [
                      params.chat as string,
                      "conversation",
                      routes.library.participants,
                      member._id,
                    ],
                  }
                : {
                    page: routes.library.participants,
                    extension: [member._id],
                  },
            )}
          >
            <img src={member.image!} alt={member.displayName!} />
          </Link>
        </TippyTooltip>

        <figcaption className={styles.member__content}>
          <div className="flex items-center pb-1">
            {member?.isInMeet ? (
              <Icon
                icon={faWifi}
                size={16}
                color="var(--color-accepted)"
                style={{ transform: "rotate(45deg)" }}
                className="mr-1"
              />
            ) : onlineStatus[member._id].isInMeet ? (
              <Icon
                icon={faWifi}
                size={16}
                color="var(--color-accepted)"
                style={{ transform: "rotate(45deg)" }}
                className="mr-2"
              />
            ) : (
              <Status
                className="mr-2"
                online={onlineStatus[member._id].online}
              />
            )}

            <h3 className="truncate line-clamp-one">{getUserName(member)}</h3>
          </div>

          <LocationAndTime
            location={member?.location || ""}
            timeZone={member?.timeZone || ""}
          />
        </figcaption>
      </figure>
      {directMessage ||
        directMeet ||
        (latestPostAndContent && (
          <menu className={styles.member__action}>
            {directMessage}
            {directMessage && (
              <Link
                href={navigation.toSpace({
                  page: routes.library.messages,
                  extension: [member._id],
                  queryParams: {
                    user: member.displayName!,
                  },
                })}
              >
                <IconButton size={20} icon={faCommentLines} />
              </Link>
            )}
            {directMeet && <IconButton size={20} icon={faCameraWeb} />}
            {latestPostAndContent && (
              <Link
                className={styles.list__badge}
                href={navigation.toSpace({
                  page: routes.library.participants,
                  queryParams: { user: member._id },
                })}
              >
                {postCount ?? 0}
              </Link>
            )}
          </menu>
        ))}
    </article>
  );
};

// <TippyTooltip
//     content={<UserPopupMenu userInfo={member} />}
//     interactive={true}
//   ></TippyTooltip>

const GridSkeleton = () => {
  return (
    <div className={styles.gridSkeleton}>
      <Skeleton className={styles.gridSkeleton__image} />
      <div className={styles.gridSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
      <div className={styles.gridSkeleton__menu}>
        <Skeleton circle width={24} height={24} />
        <Skeleton circle width={24} height={24} />
        <Skeleton circle width={24} height={24} />
      </div>
    </div>
  );
};

Grid.Skeleton = GridSkeleton;

export const List = (props: IParticipants) => {
  const { ref, postCount, onlineStatus, ...member } = props;
  const { id, tenant } = useSpace();
  const { id: userId } = useUser();
  const { handleCreateOneToOneMeetup, crateMeetupLoading } =
    useToCreateOneToOneMeetup();
  return (
    <article ref={ref} className={styles.list__card}>
      <Avatar src={member?.image} />
      <div className={styles.list__content}>
        <header className={styles.list__header}>
          <h3>
            {member?.isInMeet ? (
              <Icon
                icon={faWifi}
                size={16}
                color="var(--color-accepted)"
                style={{ transform: "rotate(45deg)" }}
                className="mr-2"
              />
            ) : onlineStatus[member._id].isInMeet ? (
              <Icon
                icon={faWifi}
                size={16}
                color="var(--color-accepted)"
                style={{ transform: "rotate(45deg)" }}
                className="mr-2"
              />
            ) : (
              <Status
                className="mr-2"
                online={onlineStatus[member._id].online}
              />
            )}

            {member.displayName}
          </h3>
          <LocationAndTime
            location={member?.location || ""}
            timeZone={member?.timeZone || ""}
          />
        </header>
        <menu className={styles.list__menu}>
          <Link
            href={`/${tenant}/${id}/messages/${member._id}?user=${member.displayName}`}
          >
            <IconButton size={20} icon={faCommentLines} />
          </Link>
          {member._id !== userId &&
            (crateMeetupLoading ? (
              <Spinner size={20} variant="primary" />
            ) : (
              <IconButton
                onClick={() => handleCreateOneToOneMeetup(member)}
                size={20}
                icon={faCameraWeb}
              />
            ))}

          <Link
            className={styles.list__badge}
            href={`/${tenant}/${id}/participants/${member._id}`}
          >
            {postCount ?? 0}
          </Link>
        </menu>
      </div>
    </article>
  );
};

const ListSkeleton = () => {
  return (
    <div className={styles.listSkeleton}>
      <Skeleton circle width={40} height={40} />
      <div className={styles.listSkeleton__content}>
        <Skeleton line={1} />
        <div className={styles.listSkeleton__menu}>
          <Skeleton circle width={24} height={24} />
          <Skeleton circle width={24} height={24} />
          <Skeleton circle width={24} height={24} />
        </div>
      </div>
    </div>
  );
};

List.Skeleton = ListSkeleton;
