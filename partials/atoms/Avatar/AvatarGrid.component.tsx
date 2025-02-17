import { Fragment, useCallback, useMemo } from "react";
import styles from "./AvatarGrid.module.scss";
import { ChatFragment } from "@type/graphql";
import imagePaths from "configs/images";
import { useParams } from "next/navigation";
import Tippy, { tippy, TippyProps } from "@tippyjs/react";
import Avatar from "./Avatar.component";
import { useUser } from "context/Auth.context";
import { faAdmin } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import Icon from "../Icon/Icon.component";

type TUser = ChatFragment["userList"];
interface AvatarGridProps extends TippyProps {
  size?: number;
  className?: string;
  participants: TUser;
}

const AvatarGrid = (props: AvatarGridProps) => {
  const { participants, className, size = 50, ...tippyProps } = props;
  const { id } = useUser();
  const { tenant } = useParams<Params>();

  const displayParticipants = useMemo(() => {
    if (!participants) return [];
    const grids: TUser = [];
    participants.forEach((participant) => {
      if (grids.length < 4 && id !== participant._id) {
        grids.push(participant);
      }
    });
    return grids;
  }, [id, participants]);

  const calculatedSize = useMemo(() => {
    const length = displayParticipants.length;
    if (length === 1) return size;

    const average = (size - 1) / 2;
    return average;
  }, [displayParticipants.length, size]);

  return (
    <Tippy
      arrow
      allowHTML
      content={<UsersPanel users={participants} />}
      {...tippyProps}
    >
      <figure
        className={[styles.figure, className].join(" ")}
        style={{ width: size, height: size }}
      >
        {displayParticipants.map((participant, index) => (
          <figure
            key={participant._id + index}
            className={styles.figure__avatar}
            style={{ width: calculatedSize, height: calculatedSize }}
          >
            {participant._id ? (
              participant?.displayName === "Admin" ? (
                <Icon icon={faAdmin} color="primary" size={40} />
              ) : (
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
              )
            ) : (
              <div className={`${styles.avatar} ${styles["avatar__empty"]}`} />
            )}
          </figure>
        ))}
      </figure>
      {/* {remainingParticipants.length > 0 && (
        <div className={styles.counter}>+{remainingParticipants.length}</div>
      )} */}
    </Tippy>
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
      {users?.map((participant) => (
        <li key={participant._id} className={styles.users__item}>
          <Avatar
            src={imagePaths.profile(tenant, participant._id, "avatar", true)}
            size={20}
          />
          <p>{participant.displayName}</p>
        </li>
      ))}
    </ul>
  );
};
