import { Fragment, useCallback } from "react";
import styles from "./AvatarGrid.module.scss";
import { ChatFragment } from "@type/graphql";
import imagePaths from "configs/images";
import { useParams } from "next/navigation";
import Tippy from "@tippyjs/react";
import Avatar from "./Avatar.component";

interface AvatarGridProps {
  participants: ChatFragment["userList"];
  className?: string;
}

// const participants = [
//   {
//     __typename: "UserProfile",
//     _id: "66e929795462c773c390065e",
//     displayName: "Md Foysal Kazi",
//   },
//   {
//     __typename: "UserProfile",
//     _id: "66eabed2b0ae701534a3a4b1",
//     displayName: "Abir Azim Badhon Badhon",
//   },
//   {
//     __typename: "UserProfile",
//     _id: "66e929795462c773c390065e",
//     displayName: "Md Foysal Kazi",
//   },
//   {
//     __typename: "UserProfile",
//     _id: "66eabed2b0ae701534a3a4b1",
//     displayName: "Abir Azim Badhon Badhon",
//   },
//   {
//     __typename: "UserProfile",
//     _id: "66e929795462c773c390065e",
//     displayName: "Md Foysal Kazi",
//   },
//   {
//     __typename: "UserProfile",
//     _id: "66eabed2b0ae701534a3a4b1",
//     displayName: "Abir Azim Badhon Badhon",
//   },
// ];
const AvatarGrid = ({ participants, className }: AvatarGridProps) => {
  const { tenant } = useParams<Params>();
  const displayParticipants = participants.slice(0, 4);
  const remainingParticipants = participants.slice(4);

  const getContainerModifier = useCallback((count: number) => {
    switch (count) {
      case 0:
      case 1:
        return styles["container__single"];
      case 2:
        return styles["container__dual"];
      case 3:
        return styles["container__triple"];
      default:
        return styles["container__quad"];
    }
  }, []);

  const getAvatarClass = useCallback((index: number, total: number) => {
    const baseClass = styles.avatar;
    if (total === 3 && index === 2) {
      return `${baseClass} ${styles["avatar__spanBottom"]}`;
    }
    return baseClass;
  }, []);

  // Empty state
  if (displayParticipants.length === 0) {
    return (
      <div className={styles.block}>
        <div className={styles["container__single"]}>
          <div className={`${styles.avatar} ${styles["avatar__empty"]}`} />
        </div>
      </div>
    );
  }

  return (
    <div className={[styles.wrapper, className].join(" ")}>
      <div className={styles.block}>
        <div
          className={`${styles.container} ${getContainerModifier(displayParticipants.length)}`}
        >
          {displayParticipants.map((participant, index) => (
            <div
              key={participant._id + index}
              className={getAvatarClass(index, displayParticipants.length)}
            >
              {participant._id ? (
                <img
                  src={imagePaths.profile(
                    tenant,
                    participant._id,
                    "avatar",
                    true,
                  )}
                  alt={participant.displayName}
                  className={styles.image}
                />
              ) : (
                <div
                  className={`${styles.avatar} ${styles["avatar__empty"]}`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
      {remainingParticipants.length > 0 && (
        <Tippy
          arrow
          allowHTML
          placement="bottom-start"
          content={<UsersPanel users={remainingParticipants} />}
        >
          <div className={styles.counter}>+{remainingParticipants.length}</div>
        </Tippy>
      )}
    </div>
  );
};

export default AvatarGrid;

interface UsersProps {
  users: ChatFragment["userList"];
}
const UsersPanel = (props: UsersProps) => {
  const { users } = props;
  const { tenant } = useParams<Params>();

  return (
    <ul className={styles.users}>
      {users.map((participant) => (
        <li key={participant._id} className={styles.users__item}>
          <Avatar
            src={imagePaths.profile(tenant, participant._id, "avatar", true)}
            size={25}
          />
          <p>{participant.displayName}</p>
        </li>
      ))}
    </ul>
  );
};
