import { createColumnHelper } from "@tanstack/react-table";

import styles from "./TableColumns.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { Fragment, HTMLProps, useEffect, useRef, useState } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisH, faEllipsisV } from "@fortawesome/pro-regular-svg-icons";
//import UserProfile from "../profile/Profile.component";
import { format, parseISO } from "date-fns";
import {
  MeetingJoinStatusEnum,
  RemoveScheduleMember,
  UserFilterInput,
} from "@type/graphql";
import getUserName from "utils/string/userName";
import { TRequestList } from "../SentInvite.component";
import {
  faCommentLines,
  faEllipsis,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import {
  faCircleCheck,
  faCircleMinus,
  faCircleQuestion,
  faHourglassStart,
} from "@fortawesome/pro-solid-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { MeetingJoinStatusEnum as MeetingJoinStatusEnumMeetup } from "@av-meetup-core/enums";
import Menu from "@atomic/ui/button/menu/Menu.component";

const columnHelper = createColumnHelper<TRequestList>();
export const columns = (
  toggleAdminMessagePanel: (value: string, userId: string) => void,
  handleRemoveParticipant: (members: RemoveScheduleMember[]) => void,
) => [
  columnHelper.accessor("userId", {
    enableSorting: false,
    header: ({ table }) => (
      <IndeterminateCheckbox
        {...{
          checked: table.getIsAllRowsSelected(),
          indeterminate: table.getIsSomeRowsSelected(),
          onChange: table.getToggleAllRowsSelectedHandler(),
        }}
      />
    ),
    cell: ({ row }) => (
      <div className="px-1">
        <IndeterminateCheckbox
          {...{
            checked: row.getIsSelected(),
            disabled: !row.getCanSelect(),
            indeterminate: row.getIsSomeSelected(),
            onChange: row.getToggleSelectedHandler(),
          }}
        />
      </div>
    ),
    size: 70,
  }),
  columnHelper.accessor("userId", {
    enableSorting: false,

    cell: (info) => {
      // const member = info.getValue();
      const member = info.row.original?.userId;
      return (
        <div className={styles.nameContainer}>
          <Avatar src={member?.image} size={30} />
          <p>
            <span className={styles.nameContainer__name}>
              {member?.displayName
                ? getUserName(member)
                : info.row.original?.email}
            </span>
            <span className={styles.nameContainer__email}>{member?.email}</span>
          </p>
        </div>
      );
    },
    header: () => "NAME",
    size: 220,
  }),
  columnHelper.accessor("userId.role", {
    cell: (info) =>
      capitalizeFirstLetter(info.getValue()?.toLocaleLowerCase() || "Guest"),
    header: () => "ROLE",
    size: 100,
  }),
  columnHelper.accessor("meetingJoinStatus", {
    cell: (info) => {
      const status = info.getValue() || "";
      const { icon, color } = meetingJoinStatus(
        status as MeetingJoinStatusEnum,
      );
      return <Icon icon={icon} size={18} color={color} />;
    },
    header: () => "STATUS",
    size: 100,
  }),
  // columnHelper.accessor("createdAt", {
  //   cell: (info) => {
  //     const inputDate = parseISO(info.getValue());
  //     const date = format(inputDate, "MM.dd.yy 'at' h:mm a");
  //     return date;
  //   },
  //   header: () => "Member Date",
  // }),
  // columnHelper.accessor("role", {
  //   cell: (info) => info.getValue() || "",
  //   header: () => "Location",
  // }),

  // columnHelper.accessor("email", {
  //   cell: (info) => info.getValue() || "",
  //   header: () => "Email Id",
  //   size: 200,
  // }),
  // columnHelper.accessor("phoneNumber", {
  //   cell: (info) => info.getValue() || "",
  //   header: () => "Phone",
  //   size: 100,
  // }),
  columnHelper.accessor("messageSeen", {
    enableSorting: false,
    cell: (info) => {
      const member = info.row.original.userId;
      const isMessageSeen = info.getValue() || false;
      // const [show, setShow] = useState(false);
      return member ? (
        <Fragment>
          <Icon
            // className={styles.menu}
            className="cursor-pointer"
            onClick={() => {
              toggleAdminMessagePanel(
                //@ts-ignore
                info.row.original?.meetId || "",
                member?._id || "",
              );
            }}
            icon={faCommentLines}
            size={18}
            color={isMessageSeen ? undefined : "primary"}
          />

          {/* <UserProfile
            show={show}
            onHide={() => setShow(false)}
            member={info.row.original}
            userFilterInput={userFilterInput}
          /> */}
        </Fragment>
      ) : null;
    },
    header: () => (
      <Icon
        // className={styles.menu}
        onClick={() => {
          toggleAdminMessagePanel("", "");
        }}
        icon={faCommentLines}
        size={18}
      />
    ),
    size: 50,
  }),
  columnHelper.accessor("userId", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [show, setShow] = useState(false);
      const member = info?.getValue();
      const original = info?.row?.original;

      return (
        <Menu
          items={[
            {
              title: "Remove",
              icon: faTrash,
              handler() {
                handleRemoveParticipant([
                  {
                    email: member?.email || original?.email || "",
                    userId: member?._id || "",
                  },
                ]);
              },
            },
          ]}
        >
          <IconButton icon={faEllipsis} />
        </Menu>
      );
    },
    header: () => (
      <IconButton
        // className={styles.menu}
        // onClick={() => setShow(true)}
        icon={faEllipsisV}
        // size={18}
      />
    ),
    size: 50,
  }),
];

function IndeterminateCheckbox({
  indeterminate,
  className = "",
  ...rest
}: { indeterminate?: boolean } & HTMLProps<HTMLInputElement>) {
  const ref = useRef<HTMLInputElement>(null!);
  useEffect(() => {
    if (typeof indeterminate === "boolean") {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, indeterminate]);

  return (
    <input
      type="checkbox"
      ref={ref}
      className={className + " cursor-pointer"}
      {...rest}
    />
  );
}

export const meetingJoinStatus = (
  status: MeetingJoinStatusEnum | MeetingJoinStatusEnumMeetup,
) => {
  let data = { icon: faCircleCheck, color: "#22C55E" };
  switch (status) {
    case MeetingJoinStatusEnum.Yes || MeetingJoinStatusEnumMeetup.Yes:
      break;
    case MeetingJoinStatusEnum.Waiting || MeetingJoinStatusEnumMeetup.Waiting:
      data = { icon: faHourglassStart, color: "#707070" };
      break;
    case MeetingJoinStatusEnum.No || MeetingJoinStatusEnumMeetup.No:
      data = { icon: faCircleMinus, color: "#EF4444" };
      break;
    case MeetingJoinStatusEnum.Maybe || MeetingJoinStatusEnumMeetup.Maybe:
      data = { icon: faCircleQuestion, color: "#EBB611" };
      break;
    default:
      data = { icon: faHourglassStart, color: "#707070" };
      break;
  }
  return data;
};
