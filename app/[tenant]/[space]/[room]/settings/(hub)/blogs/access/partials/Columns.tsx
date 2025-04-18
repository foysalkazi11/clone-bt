/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import { useMutation, useLazyQuery, useApolloClient } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import RowSelect from "@atomic/molecules/Table/partials/RowSelect/RowSelect.component";
import {
  faCalendarClock,
  faHome,
  faWarning,
  faDoorOpen,
  faSack,
  faCommentLines,
  faThumbsUp,
  faThumbsDown,
  faEllipsis,
  faFolders,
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
import { TRequestList } from "..";
import styles from "../index.module.scss";
import { format } from "date-fns";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { APPROVE_BLOG } from "@graphql/blog.graphql";
import { faBullseye, faCalendarDays } from "@fortawesome/pro-regular-svg-icons";

const columnHelper = createColumnHelper<TRequestList>();
const getColumns = (
  setSelected: Dispatch<TSelectedMessage | null>,
  setShowMessages: Dispatch<boolean>,
  setShowHubMessages: Dispatch<boolean>,
  setInvites: Dispatch<string[]>,
  onHubStream: () => void,
) => [
  columnHelper.accessor("author", {
    header: () => <p style={{ textAlign: "center" }}>Author</p>,
    size: 90,
    enableSorting: false,
    cell: (info) => {
      const member = info.getValue();
      const { slug } = useTenant();
      return (
        <TippyTooltip>
          <div className={styles.nameContainer}>
            <Avatar
              src={imagePaths.profile(slug, member?._id!, "avatar", true)}
              size={30}
            />
          </div>
        </TippyTooltip>
      );
    },
  }),
  columnHelper.accessor("title", {
    header: () => "Title",
    size: 250,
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
  columnHelper.accessor("approveStatus.currentStatus", {
    header: () => "Status",
  }),
  columnHelper.accessor("author", {
    header: () => "Submitted By",
    cell: (info) => {
      const member = info.getValue();
      return (
        <p>
          <span className={styles.nameContainer__name}>
            {getUserName(member)}
          </span>
        </p>
      );
    },
  }),
  columnHelper.accessor("spaceId", {
    header: () => "Location",
    cell: (info) => {
      const navigate = useNavigation();
      const space = info.getValue();

      return (
        <TippyTooltip content={""}>
          <Link
            href={navigate.toSpace({
              space: space?.slug!,
              page: routes.library.participants,
            })}
            className={styles.table__link}
          >
            {space?.name}
          </Link>
        </TippyTooltip>
      );
    },
  }),
  columnHelper.accessor("contextId", {
    enableSorting: false,
    header: () => {
      return (
        <IconButton
          icon={faCommentLines}
          onClick={() => {
            setShowMessages(true);
            onHubStream();
          }}
        />
      );
    },
    cell: (info) => {
      return (
        <IconButton
          variant={"primary"}
          icon={faCommentLines}
          onClick={async () => {
            if (!info || !info.getValue()) return;
            setShowMessages(true);
            setInvites([info.getValue()!]);
          }}
        />
      );
    },
    size: 50,
  }),
  columnHelper.accessor("_id", {
    header: () => "",
    enableSorting: false,
    size: 50,
    cell: (info) => {
      const blogId = info.getValue();
      const [approve] = useMutation(APPROVE_BLOG, {
        update: (cache) => {
          cache.modify({
            id: `SpaceBlog:${blogId}`,
            fields: {
              approveStatus() {
                return {
                  currentStatus: "APPROVED",
                };
              },
            },
          });
        },
      });
      const [publish] = useMutation(APPROVE_BLOG, {
        update: (cache) => {
          cache.modify({
            id: `SpaceBlog:${blogId}`,
            fields: {
              approveStatus() {
                return {
                  currentStatus: "PUBLISHED",
                };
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
                    input: {
                      blogId: blogId,
                    },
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
            {
              title: "Schedule",
              icon: faCalendarDays,
              handler() {},
            },
            {
              title: "Publish",
              icon: faBullseye,
              handler() {
                publish({
                  variables: {
                    input: {
                      blogId: blogId,
                    },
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

//   [
//   // columnHelper.accessor("id", {
//   //   enableSorting: false,
//   //   header: ({ table }) => (
//   //     <RowSelect
//   //       {...{
//   //         checked: table.getIsAllRowsSelected(),
//   //         indeterminate: table.getIsSomeRowsSelected(),
//   //         onChange: table.getToggleAllRowsSelectedHandler(),
//   //       }}
//   //     />
//   //   ),
//   //   cell: ({ row }) => (
//   //     <div className="px-1">
//   //       <RowSelect
//   //         {...{
//   //           checked: row.getIsSelected(),
//   //           disabled: !row.getCanSelect(),
//   //           indeterminate: row.getIsSomeSelected(),
//   //           onChange: row.getToggleSelectedHandler(),
//   //         }}
//   //       />
//   //     </div>
//   //   ),
//   //   size: 70,
//   // }),
//   columnHelper.accessor("userId", {
//     header: () => "Full Name",
//     size: 220,
//     cell: (info) => {
//       const member = info.getValue();
//       const isGuest = info.row.original.role === "GUEST";
//       const { slug } = useTenant();
//       return (
//         <TippyTooltip>
//           <div className={styles.nameContainer}>
//             <Avatar
//               src={
//                 isGuest
//                   ? ""
//                   : imagePaths.profile(slug, member._id, "avatar", true)
//               }
//               size={30}
//             />
//             {/* <p>
//               <span className={styles.nameContainer__name}>
//                 {getUserName(member)}
//               </span>
//               <span className={styles.nameContainer__email}>
//                 {info.row.original.role?.toLocaleLowerCase()}
//               </span>
//             </p> */}
//           </div>
//         </TippyTooltip>
//       );
//     },
//   }),
//   columnHelper.accessor("createdAt", {
//     header: () => "Date",
//     cell: (info) => {
//       const formattedDate = format(
//         new Date(info.getValue()),
//         "MM.dd.yy 'at' h:mm a",
//       );
//       return formattedDate;
//     },
//   }),
//   columnHelper.accessor("inviteType", {
//     header: () => "Location",
//     cell: (info) => {
//       const params = useParams<Params>();
//       const row = info.row.original;
//       const inheritance = useMemo(() => {
//         return getLocation(row, params);
//       }, [params, row]);

//       return (
//         <TippyTooltip content={inheritance.breadcrumb}>
//           <Link href={inheritance?.link} className={styles.table__link}>
//             {inheritance?.source}
//           </Link>
//         </TippyTooltip>
//       );
//     },
//   }),
//   columnHelper.accessor("inviteType", {
//     header: () => "Name",
//     size: 200,
//     cell: (info) => {
//       const row = info.row.original;
//       const navigate = useNavigation();
//       const { name: tenantName, slug: tenantSlug } = useTenant();
//       const { name, icon, url } = useMemo(() => {
//         if (row.inviteType === InviteType.Space) {
//           return {
//             name: row.spaceId?.name,
//             icon: SPACE_ICON[row.spaceId?.spaceType || ""],
//             url: navigate.toSpace({
//               space: row.spaceId?.slug,
//             }),
//           };
//         }
//         if (row.inviteType === InviteType.Room) {
//           return {
//             name: row.roomId?.name,
//             icon: faDoorOpen,
//             url: navigate.toSpace({
//               space: row.spaceId?.slug,
//               page: routes.library.rooms,
//               extension: [row.roomId?.slug!, routes.library.participants],
//             }),
//           };
//         }
//         if (row.inviteType === InviteType.Shelf) {
//           return {
//             name: row.shelfVersion?.archiveInfo?.archiveName,
//             icon: faFolders,
//             url: navigate.toSpace({
//               page: "archive",
//               extension: [row.shelfVersion?._id!],
//             }),
//           };
//         }
//         if (row.inviteType === InviteType.Tenant) {
//           return {
//             name: tenantName,
//             icon: faHome,
//             url: tenantSlug,
//           };
//         }
//         if (row.inviteType === InviteType.Meet) {
//           if (!row.meetId)
//             return {
//               name: "Not Found",
//               icon: faWarning,
//               url: "#",
//             };
//           return {
//             name: row.meetId.name,
//             icon: faCalendarClock,
//             url: navigate.toSpace({
//               page: routes.library.meetups,
//               extension: [row.meetId?._id!, "stream"],
//             }),
//           };
//         }
//         return {
//           name: "Unhandled",
//           icon: faSack,
//           url: "#",
//         };
//       }, [row, navigate, tenantName, tenantSlug]);
//       return (
//         <Link href={url} className={styles.table__link}>
//           <Icon icon={icon} size={16} className="mr-1" />
//           {name}
//         </Link>
//       );
//     },
//   }),
//   columnHelper.accessor("status", {
//     header: () => "Status",
//   }),
// ];

export default getColumns;
