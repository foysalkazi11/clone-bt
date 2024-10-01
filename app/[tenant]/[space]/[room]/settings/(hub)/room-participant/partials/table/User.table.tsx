import { createColumnHelper } from "@tanstack/react-table";

import styles from "./User.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { Fragment, HTMLProps, useEffect, useRef, useState } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisH } from "@fortawesome/pro-regular-svg-icons";
// import UserProfile from "../profile/Profile.component";
import { format, parseISO } from "date-fns";
import { GetAllMembersQuery, UserFilterInput } from "@type/graphql";
import getUserName from "utils/string/userName";

const columnHelper =
  createColumnHelper<GetAllMembersQuery["getAllMembersOfASpace"]["users"]>();
export const columns = [
  columnHelper.accessor("member._id", {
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
  columnHelper.accessor("member", {
    enableSorting: false,
    cell: (info) => {
      const member = info.getValue();
      const original = info.row.original;
      return (
        <div className={styles.nameContainer}>
          {/* @ts-ignore */}
          <Avatar src={member?.image} size={30} />
          <p>
            <span className={styles.nameContainer__name}>
              {getUserName(member)}
            </span>
            {/* @ts-ignore */}
            <span className={styles.nameContainer__email}>{member?.email}</span>
          </p>
        </div>
      );
    },
    header: () => "Participant",
    size: 200,
  }),
  columnHelper.accessor("member.createdAt", {
    cell: (info) => {
      const inputDate = parseISO(info.getValue());
      const date = format(inputDate, "MM.dd.yy 'at' h:mm a");
      return date;
    },
    header: () => "Member Date",
  }),
  columnHelper.accessor("member.location", {
    cell: (info) => info.getValue() || "",
    header: () => "Location",
  }),
  columnHelper.accessor("roleType", {
    cell: (info) => info.getValue() || "",
    header: () => "Member Type",
    size: 100,
  }),
  // columnHelper.accessor("email", {
  //   cell: (info) => info.getValue() || "",
  //   header: () => "Email Id",
  //   size: 200,
  // }),
  columnHelper.accessor("member.phoneNumber", {
    cell: (info) => info.getValue() || "",
    header: () => "Phone",
    size: 100,
  }),
  columnHelper.accessor("member._id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [show, setShow] = useState(false);
      return (
        <Fragment>
          <button className={styles.menu} onClick={() => setShow(true)}>
            <Icon icon={faEllipsisH} />
          </button>
          {/* <UserProfile
            show={show}
            onHide={() => setShow(false)}
            member={info.row.original}
            userFilterInput={userFilterInput}
          /> */}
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
