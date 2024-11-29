import { createColumnHelper } from "@tanstack/react-table";

import styles from "./User.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { HTMLProps, useEffect, useRef } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisH } from "@fortawesome/pro-regular-svg-icons";
import { format, parseISO } from "date-fns";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faPaperPlane, faTrash } from "@fortawesome/pro-light-svg-icons";
import { InviteInput, InviteType, RoleType } from "@type/graphql";
import useInviteUser from "hooks/api/useInviteUser";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import { useMutation } from "@apollo/client";
import { WITHDRAW_INVITE } from "@graphql/invited.graphql";
import { updateSpaceInviteList, updateTenantInviteList } from "../utils";
import useWithdrawInvite from "hooks/api/useWithdrawInvite";
import { TInviteUser } from "@atomic/organism/invite/sentInvite/SentInvite.component";

type WithdrawInviteInput = {
  inviteId: string;
  isSpaceInvite: boolean;
};

function getUserName(email: string) {
  // Define common separators
  const separators = ["@", ".", "-", "_", "+"];

  // Find the position of each separator
  const separatorIndices = separators
    .map((separator) => email.indexOf(separator))
    .filter((index) => index !== -1);

  // Determine the minimum separator position
  const separatorIndex =
    separatorIndices.length > 0 ? Math.min(...separatorIndices) : -1;

  // Extract the username based on the separator position
  const username =
    separatorIndex !== -1 ? email.substring(0, separatorIndex) : email;

  return username;
}

const formateUserName = (user: TInviteUser) => {
  let name = "";
  if (user.firstName && user.lastName) {
    name = `${user.firstName} ${user.lastName}`;
  } else if (user.firstName) {
    name = `${user.firstName}`;
  } else if (user.lastName) {
    name = `${user.lastName}`;
  } else if (user.displayName) {
    name = `${user.displayName}`;
  } else {
    name = getUserName(user?.email || "") || "";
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
    cell: (info) =>
      info.getValue() || getUserName(info.row.original.email || ""),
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
      const { handleInviteUser } = useInviteUser();
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const { handleWithdrawInvite } = useWithdrawInvite();

      const original = info.row.original;

      const handleResendInvite = async (user: TInviteUser) => {
        let input: InviteInput = {} as InviteInput;
        input = {
          email: user.email || "",
          role: user.role as RoleType,
          message: user.message || "",
          inviteType: user.spaceId ? InviteType.Space : InviteType.Tenant,
        };
        const toastId = notificationLoading();
        try {
          if (user.spaceId) {
            input = {
              ...input,
              userId: user._id || "",
              spaceId: user.spaceId || "",
            };
          }

          await handleInviteUser({ invites: [input], notRegisteredEmails: [] });
          notificationUpdate(toastId, "Invite sent successfully");
        } catch (error) {
          console.log(error);
          notificationUpdate(toastId, "Invite sent Error", "error");
        }
      };

      const funWithdrawInvite = async (inviteId: string, spaceId: string) => {
        const toastId = notificationLoading();
        try {
          await handleWithdrawInvite({
            //variables: { input: { inviteId, isSpaceInvite: !!spaceId } },
            variables: { input: { spaceId: spaceId } }, // need to work here temp change for avoid build error
            update: (cache, { data }) => {
              spaceId
                ? updateSpaceInviteList(cache, inviteId, spaceId)
                : updateTenantInviteList(cache, inviteId);
            },
          });
          notificationUpdate(toastId, "Invite sent successfully");
        } catch (error) {
          console.log(error);

          notificationUpdate(toastId, "Invite sent Error", "error");
        }
      };
      const isStatsPending = original.status === "PENDING";
      return isStatsPending ? (
        <Menu
          items={[
            {
              icon: faPaperPlane,
              title: "Resend",
              handler: () => handleResendInvite(original),
            },
            {
              icon: faTrash,
              title: "Withdraw",
              handler: () =>
                funWithdrawInvite(original._id || "", original.spaceId || ""),
            },
          ]}
        >
          <button className={styles.menu}>
            <Icon icon={faEllipsisH} />
          </button>
        </Menu>
      ) : (
        <button className={styles.menu}>
          <Icon icon={faEllipsisH} />
        </button>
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
