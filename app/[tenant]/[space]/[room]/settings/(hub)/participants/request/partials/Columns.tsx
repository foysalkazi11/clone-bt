/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import { useMutation, useLazyQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import RowSelect from "@atomic/molecules/Table/partials/RowSelect/RowSelect.component";
import {
  faPaperPlane,
  faDoorOpen,
  faSack,
  faCommentLines,
  faThumbsUp,
  faThumbsDown,
  faEllipsis,
} from "@fortawesome/pro-light-svg-icons";
import {
  ACCEPT_JOIN_REQUEST,
  CANCEL_JOIN_REQUEST,
} from "@graphql/component/Authorization.graphql";
import {
  START_CONVERSATION,
  GET_ADMIN_STREAM,
} from "@graphql/direct-message.graphql";
import { createColumnHelper } from "@tanstack/react-table";
import { InviteType } from "@type/graphql";
import imagePaths from "configs/images";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { SPACE_ICON } from "data/spaces";
import getLocation from "../utils/getLocation";
import TippyTooltip from "library/tippy";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo } from "react";
import getUserName from "utils/string/userName";
import { TRequestList } from "../page";
import styles from "../page.module.scss";
import { format } from "date-fns";

const columnHelper = createColumnHelper<TRequestList>();
const getColumns = (
  setSelected: Dispatch<TSelectedMessage | null>,
  setShowMessages: Dispatch<boolean>,
  setShowHubMessages: Dispatch<boolean>,
) => [
  columnHelper.accessor("_id", {
    enableSorting: false,
    header: ({ table }) => (
      <RowSelect
        {...{
          checked: table.getIsAllRowsSelected(),
          indeterminate: table.getIsSomeRowsSelected(),
          onChange: table.getToggleAllRowsSelectedHandler(),
        }}
      />
    ),
    cell: ({ row }) => (
      <div className="px-1">
        <RowSelect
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
    header: () => "Full Name",
    size: 220,
    cell: (info) => {
      const member = info.getValue();
      const { slug } = useTenant();
      return (
        <div className={styles.nameContainer}>
          <Avatar
            src={imagePaths.profile(slug, member._id, "avatar", true)}
            size={30}
          />
          <p>
            <span className={styles.nameContainer__name}>
              {getUserName(member)}
            </span>
            <span className={styles.nameContainer__email}>
              {info.row.original.role?.toLocaleLowerCase()}
            </span>
          </p>
        </div>
      );
    },
  }),
  columnHelper.accessor("inviteType", {
    header: () => "Type",
    size: 80,
    cell: (info) => (
      <Icon style={{ textAlign: "center" }} icon={faPaperPlane} size={16} />
    ),
  }),
  columnHelper.accessor("createdAt", {
    header: () => "Date",
    cell: (info) => {
      const formattedDate = format(
        new Date(info.getValue()),
        "MM.dd.yy 'at' h:mm a",
      );
      return formattedDate;
    },
  }),
  columnHelper.accessor("inviteType", {
    header: () => "Location",
    cell: (info) => {
      const params = useParams<Params>();
      const row = info.row.original;
      const inheritance = useMemo(() => {
        return getLocation(row, params);
      }, [params, row]);

      return (
        <TippyTooltip content={inheritance.breadcrumb}>
          <Link href={inheritance?.link} className={styles.post__space}>
            {inheritance?.source}
          </Link>
        </TippyTooltip>
      );
    },
  }),
  columnHelper.accessor("inviteType", {
    header: () => "Name",
    size: 200,
    cell: (info) => {
      const row = info.row.original;
      const [icon, name] = useMemo(() => {
        if (row.inviteType === InviteType.Space) {
          return [SPACE_ICON[row.spaceId?.spaceType || ""], row.spaceId?.name];
        }
        if (row.inviteType === InviteType.Room) {
          return [faDoorOpen, row.roomId?.name];
        }
        return [faSack, "Hello"];
      }, [row]);
      return (
        <span>
          <Icon icon={icon} size={16} className="mr-5" />
          {name}
        </span>
      );
    },
  }),
  columnHelper.accessor("status", {
    header: () => "Status",
  }),
  columnHelper.accessor("_id", {
    enableSorting: false,
    header: () => {
      return (
        <IconButton
          icon={faCommentLines}
          onClick={() => {
            setShowMessages(true);
            setShowHubMessages(true);
          }}
        />
      );
    },
    cell: (info) => {
      const { id } = useSpace();
      const [createChat] = useMutation(START_CONVERSATION);
      const [getContextMessage] = useLazyQuery(GET_ADMIN_STREAM);
      return (
        <IconButton
          icon={faCommentLines}
          onClick={async () => {
            const messages = await getContextMessage({
              variables: {
                input: {
                  limit: 1,
                  space: id,
                  inviteId: info.getValue(),
                },
              },
            });
            const inviteChat = messages.data?.listAdminMessages.items[0];
            if (!inviteChat) return;
            setSelected({
              // @ts-ignore
              parent: inviteChat,
              sibling: null,
            });
            setShowMessages(true);
          }}
        />
      );
    },
    size: 50,
  }),
  columnHelper.accessor("_id", {
    header: () => "",
    size: 50,
    cell: (info) => {
      const [approve] = useMutation(ACCEPT_JOIN_REQUEST, {
        update: (cache) => {
          cache.modify({
            id: `Invite:${info.row.original._id}`,
            fields: {
              status() {
                return "ACCEPTED";
              },
            },
          });
        },
      });
      const [decline] = useMutation(CANCEL_JOIN_REQUEST, {
        update: (cache) => {
          cache.modify({
            id: `Invite:${info.row.original._id}`,
            fields: {
              status() {
                return "REJECTED";
              },
            },
          });
        },
      });
      return (
        <Menu
          items={[
            {
              title: "Approve",
              icon: faThumbsUp,
              handler() {
                approve({
                  variables: {
                    inviteId: info.row.original._id ?? "",
                  },
                });
              },
            },
            {
              title: "Decline",
              icon: faThumbsDown,
              handler() {
                decline({
                  variables: {
                    inviteId: info.row.original._id ?? "",
                  },
                });
              },
            },
          ]}
        >
          <IconButton icon={faEllipsis} />
        </Menu>
      );
    },
  }),
];

export default getColumns;
