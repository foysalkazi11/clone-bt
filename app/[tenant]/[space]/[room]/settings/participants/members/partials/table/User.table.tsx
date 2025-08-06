import { createColumnHelper } from "@tanstack/react-table";

import styles from "./User.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { Fragment, HTMLProps, useEffect, useRef, useState } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisH } from "@fortawesome/pro-regular-svg-icons";
import UserProfile from "../profile/Profile.component";
import { format, parseISO } from "date-fns";
import { UserFilterInput } from "@type/graphql";
import getUserName from "utils/string/userName";

const columnHelper = createColumnHelper<FilterUser>();
export const columns = (userFilterInput: UserFilterInput = {}) => [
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
        <div className={styles.nameContainer}>
          <Avatar src={member?.image} size={30} />
          <p>
            <span className={styles.nameContainer__name}>
              {getUserName(member)}
            </span>
            <span className={styles.nameContainer__email}>{member?.email}</span>
          </p>
        </div>
      );
    },
    header: () => "Participant",
    size: 200,
  }),
  columnHelper.accessor("createdAt", {
    cell: (info) => {
      const inputDate = parseISO(info.getValue());
      const date = format(inputDate, "MM.dd.yy 'at' h:mm a");
      return date;
    },
    header: () => "Member Date",
  }),
  columnHelper.accessor("location", {
    cell: (info) => info.getValue() || "",
    header: () => "Location",
  }),
  columnHelper.accessor("role", {
    cell: (info) => {
      const member = info.row.original;
      const isSupervisor = member?.isSupervisor;
      return isSupervisor
        ? info.getValue() + " (Supervisor)" || ""
        : info.getValue() || "";
    },
    header: () => "Member Type",
    size: 100,
  }),
  // columnHelper.accessor("email", {
  //   cell: (info) => info.getValue() || "",
  //   header: () => "Email Id",
  //   size: 200,
  // }),
  columnHelper.accessor("phoneNumber", {
    cell: (info) => info.getValue() || "",
    header: () => "Phone",
    size: 100,
  }),
  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [show, setShow] = useState(false);
      return (
        <Fragment>
          <button className={styles.menu} onClick={() => setShow(true)}>
            <Icon icon={faEllipsisH} />
          </button>
          <UserProfile
            show={show}
            onHide={() => setShow(false)}
            member={info.row.original}
            userFilterInput={userFilterInput}
          />
        </Fragment>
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

  return (
    <input
      type="checkbox"
      ref={ref}
      className={className + " cursor-pointer"}
      {...rest}
    />
  );
}
