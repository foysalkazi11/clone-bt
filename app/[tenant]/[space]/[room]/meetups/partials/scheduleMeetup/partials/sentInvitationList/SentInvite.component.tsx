import React, { Fragment, useMemo, useState } from "react";
import styles from "./SentInvite.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useParams, useRouter } from "next/navigation";
import { useRoom } from "context/Room.context";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import { format, parseISO } from "date-fns";
import Menu from "@atomic/ui/button/menu/Menu.component";
import useInviteUser from "hooks/api/useInviteUser";
import {
  AdminMessageFilter,
  GetAScheduleMeetupInviteListQuery,
  GetSpaceInviteInfoQuery,
  InviteInput,
  InviteType,
  RemoveScheduleMember,
  RequestsQuery,
  RoleType,
} from "@type/graphql";
import { notificationLoading, notificationUpdate } from "library/notification";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import useWithdrawInvite from "hooks/api/useWithdrawInvite";
import { updateSpaceInviteList } from "app/[tenant]/[space]/[room]/settings/(hub)/invited/partials/utils";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faCircleCheck,
  faCircleMinus,
  faCircleQuestion,
  faHourglassStart,
} from "@fortawesome/pro-solid-svg-icons";
import {
  useReactTable,
  getSortedRowModel,
  getCoreRowModel,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";
import { columns } from "./table/TableColumns";
import Table from "@atomic/molecules/Table/Table.component";
import { useCreateAndViewMeetupContext } from "context/CreateAndViewMeetupList.context";
import { useMutation } from "@apollo/client";
import { REMOVE_MEMBER_FROM_SCHEDULE_MEETING } from "@graphql/meetup.graphql";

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
// export type TRequestList =
//   GetSpaceInviteInfoQuery["getSpaceInviteInfo"]["spaceInvites"][number];
export type TRequestList = NonNullable<
  GetAScheduleMeetupInviteListQuery["getAMeetInfo"]["scheduleMeetMembers"]
>[number];
//GetAScheduleMeetupInviteListQuery

type TSentInvite = {
  editMeetupId?: string;
  rowSelection?: {};
  setRowSelection?: React.Dispatch<React.SetStateAction<{}>>;
  getAMeetInfo?: GetAScheduleMeetupInviteListQuery["getAMeetInfo"];
};
const SentInvite = ({
  editMeetupId = "",
  rowSelection = {},
  setRowSelection = () => {},
  getAMeetInfo = {},
}: TSentInvite) => {
  const params = useParams();
  const { tenant = "", spaceType = "", space = "" } = params;
  const { slug: roomId = "", isRoom } = useRoom();
  const { handleInviteUser } = useInviteUser();
  const { handleWithdrawInvite } = useWithdrawInvite();
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 1,
    pageSize: 8,
  });
  // const [rowSelection, setRowSelection] = React.useState({});
  const [sorting, setSorting] = useState<SortingState>([]);
  const [removeParticipant, { loading }] = useMutation(
    REMOVE_MEMBER_FROM_SCHEDULE_MEETING,
  );

  const { changePanel, updateEditMeetupId } = useCreateAndViewMeetupContext();

  const handleRemoveParticipant = async (members: RemoveScheduleMember[]) => {
    try {
      await removeParticipant({
        variables: { input: { meetId: editMeetupId, members } },
      });
    } catch (error) {
      console.log(error);
    }
  };

  const openAdminMessagePanel = async (meetId: string, userId: string) => {
    updateEditMeetupId(meetId, userId);
    changePanel("adminStream");
  };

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
      await handleInviteUser(input);
      notificationUpdate(toastId, "Invite resend successfully");
    } catch (error) {
      console.log(error);
      notificationUpdate(toastId, "Invite resend Error", "error");
    }
  };
  // const { data } = useQuery(GET_A_SCHEDULE_MEETUP_INVITE_LIST, {
  //   variables: { meetId: editMeetupId },
  //   skip: !editMeetupId,
  //   fetchPolicy: "cache-and-network",
  // });

  // const { data, loading } = useQuery(GET_SPACE_INVITE_INFO, {
  //   variables: {
  //     input: {
  //       limit: 12,
  //       page: 1,
  //       spaceId: space as string,
  //       roomId,
  //       filterInvite: {},
  //     },
  //   },
  // });

  const invitees = useMemo(() => {
    return {
      spaceInvites: getAMeetInfo.scheduleMeetMembers?.map((invitee) => ({
        ...invitee,
        meetId: getAMeetInfo?.meetId,
      })),
      total: getAMeetInfo.scheduleMeetMembers?.length,
      scheduleMemberAcceptanceChart: getAMeetInfo.scheduleMemberAcceptanceChart,
    };
  }, [
    getAMeetInfo.meetId,
    getAMeetInfo.scheduleMeetMembers,
    getAMeetInfo.scheduleMemberAcceptanceChart,
  ]);

  const table = useReactTable({
    data: invitees.spaceInvites || [],
    columns: columns(openAdminMessagePanel, handleRemoveParticipant),
    manualPagination: true,
    pageCount: -1,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      pagination: { pageIndex, pageSize },
      sorting,
      rowSelection,
    },
  });

  return (
    <Fragment>
      <div className={styles.inviteInfoBar}>
        <SmallInfoBox
          text="Invited"
          amount={invitees.scheduleMemberAcceptanceChart?.invited || 0}
        />
        <div className="flex items-center gap-5">
          <SmallInfoBox
            icon={faCircleCheck}
            text="Yes"
            amount={invitees.scheduleMemberAcceptanceChart?.YES || 0}
            color="#22C55E"
          />
          <SmallInfoBox
            icon={faCircleQuestion}
            text="Maybe"
            amount={invitees.scheduleMemberAcceptanceChart?.MAYBE || 0}
            color="#EBB611"
          />
          <SmallInfoBox
            icon={faCircleMinus}
            text="No"
            amount={invitees.scheduleMemberAcceptanceChart?.NO || 0}
            color="#EF4444"
          />
          <SmallInfoBox
            icon={faHourglassStart}
            text="Waiting"
            amount={invitees.scheduleMemberAcceptanceChart?.WAITING || 0}
            color="#707070"
          />
        </div>
      </div>
      <Table table={table} pagination={true} totalCount={invitees?.total} />
    </Fragment>
  );
};

type SmallInfoBoxType = {
  icon?: TFontawesomeIcon;
  color?: string;
  iconSize?: number;
  text: string;
  amount: number;
};
const SmallInfoBox = ({
  icon,
  color,
  iconSize = 18,
  text,
  amount,
}: SmallInfoBoxType) => {
  return (
    <div className={styles.singleInfoBox}>
      {icon && <Icon icon={icon} color={color} size={iconSize} />}
      <span className={styles.singleInfoBox__test}>{text}</span>
      <span className={styles.singleInfoBox__amount}>{amount}</span>
    </div>
  );
};

export default SentInvite;
