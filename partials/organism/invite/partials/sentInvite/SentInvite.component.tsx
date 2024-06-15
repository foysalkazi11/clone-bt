import React, { useMemo } from "react";
import styles from "./SentInvite.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCircleUser,
  faEllipsisVertical,
  faPaperPlane,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import { GET_SPACE_INVITE_INFO } from "@graphql/invited.graphql";
import { useParams } from "next/navigation";
import { useRoom } from "context/Room.context";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import { format, parseISO } from "date-fns";
import Menu from "@atomic/atoms/Menu/Menu.component";
const numArray = createNumArray(7);

const convertDate = (info: string) => {
  const inputDate = parseISO(info);
  const date = format(inputDate, "MM.dd.yy");
  return date;
};

const SentInvite = () => {
  const params = useParams();
  const { tenant = "", spaceType = "", space = "" } = params;
  const { slug: roomId = "", isRoom } = useRoom();

  const { data, loading } = useQuery(GET_SPACE_INVITE_INFO, {
    variables: {
      input: {
        limit: 12,
        page: 1,
        spaceId: space as string,
        roomId,
        filterInvite: {},
      },
    },
  });

  const invitees = useMemo(() => {
    return {
      spaceInvites: data?.getSpaceInviteInfo?.spaceInvites,
      total: data?.getSpaceInviteInfo.total,
    };
  }, [data?.getSpaceInviteInfo?.spaceInvites, data?.getSpaceInviteInfo.total]);
  return (
    <div className={styles.sentInviteUserContainer}>
      <header
        className={`${styles.sentInviteUserContainer__singleInviteeLayout} ${styles.sentInviteUserContainer__header}`}
      >
        <p>Name</p>
        <p>Role</p>
        <p>Join</p>
        <p></p>
      </header>
      <div className={`${styles.sentInviteUserContainer__infoContainer} `}>
        {loading ? (
          <InviteLoading />
        ) : (
          invitees?.spaceInvites?.map((invitee) => {
            const { userId, role, joinDate, _id } = invitee;
            const name =
              userId?.displayName ||
              `${userId?.firstName} ${userId?.lastName}` ||
              userId?.email ||
              "";
            return (
              <SingleInvitee
                key={_id}
                name={name}
                role={role || ""}
                joinDate={joinDate || ""}
                image={userId?.image || ""}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

const InviteLoading = () =>
  numArray.map((num) => <SingleInvitee.Skeleton key={num} />);

const moreMenu = [
  {
    icon: faCircleUser,
    title: "Profile",
    handler: () => {},
  },

  {
    icon: faPaperPlane,
    title: "Resent",
    handler: () => {},
  },
  {
    icon: faTrash,
    title: "Withdraw",
    handler: () => {},
  },
];

type SingleInviteeProps = {
  name?: string;
  image?: string;
  role?: string;
  joinDate?: string;
};

const SingleInvitee = ({
  name = "",
  image = "",
  role = "",
  joinDate = "",
}: SingleInviteeProps) => {
  return (
    <div className={`${styles.sentInviteUserContainer__singleInviteeLayout} `}>
      <div className={styles.sentInviteUserContainer__name}>
        <Avatar src={image} size={25} />
        <p>{name}</p>
      </div>
      <p className={styles.sentInviteUserContainer__info}>{role}</p>
      <p className={styles.sentInviteUserContainer__info}>
        {joinDate && convertDate(joinDate)}
      </p>
      <Menu items={moreMenu}>
        <Icon size={24} icon={faEllipsisVertical} />
      </Menu>
    </div>
  );
};

const SingleInviteeSkeleton = () => {
  return (
    <div className={styles.sentInviteSkeleton}>
      <Skeleton circle width={25} height={25} className="mr-10" />
      <Skeleton line={1} width={"75%"} />
    </div>
  );
};

SingleInvitee.Skeleton = SingleInviteeSkeleton;

export default SentInvite;
