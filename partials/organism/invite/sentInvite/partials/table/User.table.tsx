import { createColumnHelper } from "@tanstack/react-table";

import styles from "./User.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import {
  Fragment,
  HTMLProps,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisH, faEllipsisV } from "@fortawesome/pro-regular-svg-icons";
//import UserProfile from "../profile/Profile.component";
import { format, parseISO } from "date-fns";
import { UserFilterInput } from "@type/graphql";
import getUserName from "utils/string/userName";
import { TRequestList } from "../../SentInvite.component";
import { faCommentLines } from "@fortawesome/pro-light-svg-icons";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import {
  faCircleCheck,
  faHourglassStart,
} from "@fortawesome/pro-solid-svg-icons";

const columnHelper = createColumnHelper<TRequestList>();
export const columns = () => [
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
  columnHelper.accessor("userId", {
    enableSorting: false,

    cell: (info) => {
      // const member = info.getValue();
      const member = info.row.original.userId;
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
    header: () => "NAME",
    size: 220,
  }),
  columnHelper.accessor("role", {
    cell: (info) =>
      capitalizeFirstLetter(info.getValue()?.toLocaleLowerCase() || ""),
    header: () => "ROLE",
    size: 100,
  }),
  columnHelper.accessor("status", {
    cell: (info) => {
      const status = info.getValue() || "";
      // @ts-ignore
      const { icon, color } = useMemo(() => {
        let data = { icon: faCircleCheck, color: "#22C55E" };
        switch (status) {
          case "ACCEPTED":
            break;
          case "PENDING":
            data = { icon: faHourglassStart, color: "#707070" };
            break;

          default:
            break;
        }
        return data;
      }, [status]);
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
  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [show, setShow] = useState(false);
      return (
        <Fragment>
          <Icon
            // className={styles.menu}
            // onClick={() => setShow(true)}
            icon={faCommentLines}
            size={18}
          />

          {/* <UserProfile
            show={show}
            onHide={() => setShow(false)}
            member={info.row.original}
            userFilterInput={userFilterInput}
          /> */}
        </Fragment>
      );
    },
    header: () => (
      <Icon
        // className={styles.menu}
        // onClick={() => setShow(true)}
        icon={faCommentLines}
        size={18}
      />
    ),
    size: 50,
  }),
  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [show, setShow] = useState(false);
      return (
        <Fragment>
          <Icon
            // className={styles.menu}
            // onClick={() => setShow(true)}
            icon={faEllipsisV}
            size={18}
          />

          {/* <UserProfile
            show={show}
            onHide={() => setShow(false)}
            member={info.row.original}
            userFilterInput={userFilterInput}
          /> */}
        </Fragment>
      );
    },
    header: () => (
      <Icon
        // className={styles.menu}
        // onClick={() => setShow(true)}
        icon={faEllipsisV}
        size={18}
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
