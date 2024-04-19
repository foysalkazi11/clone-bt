import { createColumnHelper } from "@tanstack/react-table";

import styles from "./User.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { Fragment, HTMLProps, useEffect, useRef, useState } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faArrowDownUpAcrossLine, faEllipsisH } from "@fortawesome/pro-regular-svg-icons";
import { format, parseISO } from "date-fns";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faPaperPlane } from "@fortawesome/pro-light-svg-icons";
import { TInviteUser } from "../../page";

const formateUserName = (user: TInviteUser) => {
  let name = "";
  if (user.firstName && user.lastName) {
    name = `${user.firstName} ${user.lastName}`;
  } else if (user.firstName) {
    name = `${user.firstName}`;
  } else if (user.lastName) {
    name = `${user.lastName}`;
  } else {
    name = user?.displayName || "";
  }
  return name;
};

const columnHelper = createColumnHelper<TInviteUser>();
export const columns = [
  columnHelper.accessor("_id", {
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
  columnHelper.accessor("displayName", {
    enableSorting: false,
    cell: (info) => {
      // const member = info.getValue();
      const member = info.row.original;
      return (
        <span className={styles.name}>
          <Avatar src={member?.image} size={30} className="mr-10" />
          {formateUserName(member)}
        </span>
      );
    },
    header: () => "Full Name",
  }),
  columnHelper.accessor("displayName", {
    cell: (info) => info.getValue() || "",
    header: () => "User Name",
  }),
  columnHelper.accessor("createdAt", {
    cell: (info) => {
      const inputDate = parseISO(info.getValue() || ("" as string));
      const date = format(inputDate, "MM.dd.yy 'at' h:mm a");
      return date;
    },
    header: () => "Sent",
  }),

  columnHelper.accessor("role", {
    cell: (info) => info.getValue() || "",
    header: () => "Role",
  }),
  columnHelper.accessor("email", {
    cell: (info) => info.getValue() || "",
    header: () => "Email Id",
    size: 200,
  }),
  columnHelper.accessor("status", {
    cell: (info) => info.getValue() || "",
    header: () => "Status",
    size: 100,
  }),
  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [show, setShow] = useState(false);
      return (
        <Menu
          items={[
            {
              icon: faPaperPlane,
              title: "Resent",
              handler: () => {},
            },
            {
              icon: faArrowDownUpAcrossLine,
              title: "Delete",
              handler: () => {},
            },
          ]}
        >
          <button className={styles.menu}>
            <Icon icon={faEllipsisH} />
          </button>
        </Menu>
      );
    },
    header: () => "",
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

  return <input type="checkbox" ref={ref} className={className + " cursor-pointer"} {...rest} />;
}
