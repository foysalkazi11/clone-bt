import Icon from "@atomic/atoms/Icon/Icon.component";
import { faEllipsisH } from "@fortawesome/pro-light-svg-icons";
import { createColumnHelper } from "@tanstack/react-table";
import { GetAllSpacesForAdminQuery } from "@type/graphql";
import { format, parseISO } from "date-fns";
import { Fragment } from "react";
import styles from "./Space.module.scss";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import routes from "routes";
import Options from "@atomic/molecules/Options.component";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import { DELETE_SPACE, GET_ALL_SPACES_FOR_ADMIN } from "@graphql/space.graphql";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";

const columnHelper =
  createColumnHelper<
    GetAllSpacesForAdminQuery["getAllSpacesForAdmin"]["spaces"][number]
  >();

export const columns = [
  columnHelper.accessor("name", {
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const navigation = useNavigation();
      const route = navigation.toSpace({
        page: routes.settings.space.spaces,
        extension: ["create-space"],
        queryParams: {
          slug: info.row.original.slug,
        },
      });
      return (
        <Link href={route} className={styles.settings__button}>
          {info.getValue()}
        </Link>
      );
    },
    header: () => "Full Name",
  }),
  columnHelper.accessor("createdAt", {
    cell: (info) => {
      const inputDate = parseISO(info.getValue());
      const date = format(inputDate, "MM.dd.yy 'at' h:mm a");
      return date;
    },
    header: () => "Creation Date",
  }),
  columnHelper.accessor("spaceType", {
    cell: (info) => info.getValue() || "",
    header: () => "Type",
  }),
  columnHelper.accessor("participantCount", {
    cell: (info) => info.getValue(),
    header: () => "Participants",
  }),
  columnHelper.accessor("_id", {
    cell: (info) => "253",
    header: () => "Engagement",
  }),
  columnHelper.accessor("visitationCount", {
    cell: (info) => info.getValue(),
    header: () => "Visitation",
  }),

  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [removeASpace] = useMutation(DELETE_SPACE);
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const router = useRouter();
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const navigation = useNavigation();
      const route = navigation.toSpace({
        page: routes.settings.space.spaces,
        extension: ["create-space"],
        queryParams: {
          slug: info.row.original.slug,
        },
      });

      const handleRemoveASpace = async (spaceId: string) => {
        const tostId = notificationLoading();
        try {
          await removeASpace({
            variables: { spaceId },
            update: (cache, { data }) => {
              const dataAllSpaces = cache.readQuery({
                query: GET_ALL_SPACES_FOR_ADMIN,
              });
              console.log(dataAllSpaces);

              // cache.modify({
              //   id: `Space:${spaceId}`,
              //   fields: {
              //     participantCount: (count) => count - 1,
              //   },
              // });
            },
          });
          notificationUpdate(tostId, "Removed successfully", "success");
        } catch (error) {}
        // removeASpace({ variables: { id: info.row.original._id } })
        //  .then(() => {
        //     router.push(participants);
        //   })
        //  .catch((error) => console.error(error));

        notificationUpdate(tostId, "Failed to remove", "error");
      };

      return (
        <Options
          onDelete={() => handleRemoveASpace(info.row.original.slug)}
          onEdit={() => router.push(route)}
        />
      );
    },
    header: () => "",
    size: 50,
  }),
];
