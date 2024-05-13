import React from "react";
import styles from "./View.module.scss";
import { Member } from "@type/graphql";
import { faCameraWeb, faCommentLines, faLocation, faLocationDot } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { useSpace } from "hooks/useSpace";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Status from "@atomic/atoms/Status/Status.component";
import Clock, { LocationAndTime } from "./Timezone.component";
import { keepTillComma } from "utils/string/split";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface IParticipants extends Member {
  onlineStatus: {
    [key: string]: boolean;
  };
  postCount?: number | null | undefined;
  ref?: (node: HTMLLIElement) => void;
}

export const Grid = (props: IParticipants) => {
  const { ref, postCount, onlineStatus, ...member } = props;
  const navigation = useNavigation();
  const { space } = useSpace();
  const { chatHistory, directMessage, location, meetCall } = space.participantsSettings;

  return (
    <article ref={ref} className={styles.member}>
      <figure className={styles.member__main}>
        <Link href={navigation.toSpace({ page: routes.library.participants, extension: [member._id] })}>
          <img src={member.image!} alt={member.displayName!} />
        </Link>
        <figcaption className={styles.member__content}>
          <h3>
            <Status className="mr-10" online={onlineStatus[member._id]} /> {member.displayName}
          </h3>
          <LocationAndTime location={member?.location || ""} timeZone={member?.timeZone || ""} />
        </figcaption>
      </figure>
      <menu className={styles.member__action}>
        {space.participantsSettings.directMessage}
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
        {meetCall && <IconButton size={20} icon={faCameraWeb} />}
        {chatHistory && (
          <Link
            className={styles.list__badge}
            href={navigation.toSpace({ page: routes.library.participants, queryParams: { user: member._id } })}
          >
            {postCount ?? 0}
          </Link>
        )}
      </menu>
    </article>
  );
};

export const List = (props: IParticipants) => {
  const { ref, postCount, onlineStatus, ...member } = props;
  const { id, tenant } = useSpace();
  return (
    <article ref={ref} className={styles.list__card}>
      <Avatar src={member.image} />
      <div className={styles.list__content}>
        <header className={styles.list__header}>
          <h3>
            <Status className="mr-10" online={onlineStatus[member._id]} />
            {member.displayName}
          </h3>
          <LocationAndTime location={member?.location || ""} timeZone={member?.timeZone || ""} />
        </header>
        <menu className={styles.list__menu}>
          <Link href={`/${tenant}/${id}/messages/${member._id}?user=${member.displayName}`}>
            <IconButton size={20} icon={faCommentLines} />
          </Link>
          <IconButton size={20} icon={faCameraWeb} />
          <Link className={styles.list__badge} href={`/${tenant}/${id}/participants/${member._id}`}>
            {postCount ?? 0}
          </Link>
        </menu>
      </div>
    </article>
  );
};
