import React, { useMemo, useState } from "react";
import styles from "./SentInvite.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCircleUser,
  faEllipsisVertical,
  faPaperPlane,
  faTrash,
  IconDefinition,
} from "@fortawesome/pro-light-svg-icons";
import { useQuery } from "@apollo/client";
import { GET_SPACE_INVITE_INFO } from "@graphql/invited.graphql";
import { useParams } from "next/navigation";
import { useRoom } from "context/Room.context";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import { format, parseISO } from "date-fns";
import Menu from "@atomic/atoms/Menu/Menu.component";
import useInviteUser from "hooks/api/useInviteUser";
import {
  GetSpaceInviteInfoQuery,
  InviteInput,
  InviteType,
  RequestsQuery,
  RoleType,
} from "@type/graphql";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import useWithdrawInvite from "hooks/api/useWithdrawInvite";
import { updateSpaceInviteList } from "app/[tenant]/[space]/[room]/settings/(hub)/invited/partials/utils";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const numArray = createNumArray(7);

export type TInviteUser = {
  _id?: string | null | undefined;
  email?: string | null | undefined;
  firstName?: string | null | undefined;
  lastName?: string | null | undefined;
  status?: string | null | undefined;
  displayName?: string | null | undefined;
  role?: string | null | undefined;
  image?: string | null | undefined;
  createdAt?: string;
  message?: string | null | undefined;
  spaceId?: string | null | undefined;
  userId?: string | null | undefined;
};

const convertDate = (info: string) => {
  const inputDate = parseISO(info);
  const date = format(inputDate, "MM.dd.yy");
  return date;
};
export type TRequestList =
  GetSpaceInviteInfoQuery["getSpaceInviteInfo"]["spaceInvites"][number];

const SentInvite = () => {
  const params = useParams();
  const { tenant = "", spaceType = "", space = "" } = params;
  const { slug: roomId = "", isRoom } = useRoom();
  const { handleInviteUser } = useInviteUser();
  const { handleWithdrawInvite } = useWithdrawInvite();

  const funWithdrawInvite = async (inviteId: string) => {
    const toastId = notificationLoading();
    try {
      await handleWithdrawInvite({
        variables: {
          // input: { inviteId, isSpaceInvite: true, roomId: !!roomId },
          input: { roomId: roomId ? true : false, spaceId: space as string },
        },
        update: (cache, { data }) => {
          roomId
            ? () => {}
            : updateSpaceInviteList(cache, inviteId, space as string);
        },
      });
      notificationUpdate(toastId, "Invite withdraw successfully");
    } catch (error) {
      console.log(error);

      notificationUpdate(toastId, "Invite withdraw Error", "error");
    }
  };

  const handleResendInvite = async (user: TInviteUser) => {
    let input: InviteInput = {} as InviteInput;
    input = {
      email: user.email || "",
      role: user.role as RoleType,
      message: user.message || "",
      userId: user._id || "",
      inviteType: roomId ? InviteType.Room : InviteType.Space,
      spaceId: space as string,
      tenantId: tenant as string,
      roomId,
    };
    const toastId = notificationLoading();
    try {
      await handleInviteUser({ invites: [input], notRegisteredEmails: [] });
      notificationUpdate(toastId, "Invite resend successfully");
    } catch (error) {
      console.log(error);
      notificationUpdate(toastId, "Invite resend Error", "error");
    }
  };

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
        <p>Status</p>
        <p></p>
      </header>
      <div className={`${styles.sentInviteUserContainer__infoContainer} `}>
        {loading ? (
          <InviteLoading />
        ) : (
          invitees?.spaceInvites?.map((invitee) => {
            return (
              <SingleInvitee
                key={invitee._id}
                invitee={invitee}
                handleResendInvite={handleResendInvite}
                handleWithdrawInvite={funWithdrawInvite}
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

type SingleInviteeProps = {
  invitee: GetSpaceInviteInfoQuery["getSpaceInviteInfo"]["spaceInvites"][number];
  handleResendInvite?: (user: TInviteUser) => void;
  handleWithdrawInvite?: (inviteId: string) => void;
};

const SingleInvitee = ({
  invitee,
  handleResendInvite = () => {},
  handleWithdrawInvite = () => {},
}: SingleInviteeProps) => {
  const { userId, role, joinDate, status, message } = invitee;
  const { email, _id } = userId!;
  const name =
    userId?.displayName ||
    `${userId?.firstName} ${userId?.lastName}` ||
    userId?.email ||
    "";
  const image = userId?.image || "";

  const moreMenu = React.useMemo(
    () => [
      // {
      //   icon: faCircleUser,
      //   title: "Profile",
      //   handler: () => {},
      // },

      {
        icon: faPaperPlane,
        title: "Resend",
        handler: () =>
          handleResendInvite({
            email,
            role,
            message,
            _id,
          }),
      },
      {
        icon: faTrash,
        title: "Withdraw",
        handler: () => handleWithdrawInvite(invitee._id),
      },
    ],
    [],
  );
  return (
    <div className={`${styles.sentInviteUserContainer__singleInviteeLayout} `}>
      <div className={styles.sentInviteUserContainer__name}>
        <Avatar src={image} size={25} />
        <p>{name}</p>
      </div>
      <p className={styles.sentInviteUserContainer__info}>
        {capitalizeFirstLetter(role?.toLowerCase() as string)}
      </p>
      <p className={styles.sentInviteUserContainer__info}>
        {/* { joinDate && convertDate(joinDate)} */}
        {capitalizeFirstLetter(status?.toLowerCase() as string)}
      </p>
      <Menu items={moreMenu}>
        <IconButton size={24} icon={faEllipsisVertical} />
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
