import React, { Fragment, useMemo, useState } from "react";
import styles from "./SentInvite.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCommentLines,
  faTimes,
  IconDefinition,
} from "@fortawesome/pro-light-svg-icons";
import { useLazyQuery, useQuery } from "@apollo/client";
import { useParams } from "next/navigation";
import { useRoom } from "context/Room.context";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import { format, parseISO } from "date-fns";
import Menu from "@atomic/ui/button/menu/Menu.component";
import useInviteUser from "hooks/api/useInviteUser";
import {
  AdminMessageFilter,
  GetAScheduleMeetupDetailsViewQuery,
  GetAScheduleMeetupInviteListQuery,
  GetSpaceInviteInfoQuery,
  InviteInput,
  InviteType,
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
import {
  GET_A_SCHEDULE_MEETUP_INVITE_LIST,
  GET_CHAT_ID_FOR_ADMIN_MESSAGE,
} from "@graphql/meetup.graphql";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import Conversation from "app/[tenant]/[space]/[room]/settings/participants/access/partials/Conversation";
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
  GetAScheduleMeetupDetailsViewQuery["getAMeetInfo"]["scheduleMeetMembers"]
>[number];
//GetAScheduleMeetupDetailsViewQuery

type TSentInvite = {
  editMeetupId?: string;
  rowSelection?: {};
  setRowSelection?: React.Dispatch<React.SetStateAction<{}>>;
  getAMeetInfo?: GetAScheduleMeetupDetailsViewQuery["getAMeetInfo"];
};
const MeetingInviteList = ({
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
  const [filter, setFilter] = useState<AdminMessageFilter>({});
  const [invites, setInvites] = useState<string[]>([]);
  const [showMessages, setShowMessages] = useState(false);
  const [getChatIdForAdmin] = useLazyQuery(GET_CHAT_ID_FOR_ADMIN_MESSAGE);

  const openAdminMessagePanel = async (meetId: string, userId: string) => {
    try {
      if (meetId && userId) {
        const { data } = await getChatIdForAdmin({
          variables: { input: { meetId, userId } },
        });
        setInvites([data?.getChatIdForAdminMessage?.inviteId || ""]);
        toggleAdminMessagePanel();
      } else {
        setInvites([]);
        toggleAdminMessagePanel();
      }
    } catch (error) {}
  };
  const toggleAdminMessagePanel = () => {
    setShowMessages((pre) => !pre);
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
    columns: columns(openAdminMessagePanel),
    manualPagination: true,
    pageCount: -1,
    onPaginationChange: setPagination,
    enableMultiSort: true,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    // autoResetPageIndex: true,

    state: {
      pagination: { pageIndex, pageSize },
      sorting,
      rowSelection,
    },
  });

  return (
    <Fragment>
      <Panel
        float={true}
        always={false}
        // width="200px"
        className={styles.panel}
        icon={faCommentLines}
        direction="right"
        open={showMessages}
        onToggle={() => {
          toggleAdminMessagePanel();
          // setShowHubMessages(false);
          // setSelected(null);
          // if (!showMessages) onHubStream();
        }}
      >
        <Actionbar title="Admin Stream">
          <IconButton
            variant="outline"
            icon={faTimes}
            onClick={toggleAdminMessagePanel}
          />
        </Actionbar>
        <Conversation invites={invites} filter={filter} />
      </Panel>
      <div className={styles.inviteInfoBar}>
        <SmallInfoBox
          text="Invited"
          amount={invitees.scheduleMemberAcceptanceChart?.invited || 0}
        />
        {/* <div className="flex items-center gap-5">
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
        </div> */}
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

export default MeetingInviteList;
