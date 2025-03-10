import { createColumnHelper } from "@tanstack/react-table";
import { GetAllSpacesForAdminQuery } from "@type/graphql";
import { format, parseISO } from "date-fns";
import styles from "./Space.module.scss";
import useNavigation from "hooks/useNavigation";
import Link from "next/link";
import routes from "routes";
import Options from "@atomic/molecules/options/Options.component";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client";
import {
  DELETE_SPACE,
  EDIT_SPACE,
  GET_ALL_SPACES_FOR_ADMIN,
} from "@graphql/space.graphql";
import { notificationLoading, notificationUpdate } from "library/notification";
import { faStar } from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";

const columnHelper =
  createColumnHelper<
    GetAllSpacesForAdminQuery["getAllSpacesForAdmin"]["spaces"][number]
  >();

export const columns = ({
  pageIndex,
  pageSize,
}: {
  pageIndex: number;
  pageSize: number;
}) => [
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
          {info.row.original?.isFeatured ? <Icon icon={faStar} /> : ""}{" "}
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
      const router = useRouter();
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [removeASpace] = useMutation(DELETE_SPACE, {
        onCompleted() {
          router.refresh();
        },
      });
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [editASpace] = useMutation(EDIT_SPACE);
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const navigation = useNavigation();
      const route = navigation.toSpace({
        page: routes.settings.space.spaces,
        extension: ["create-space"],
        queryParams: {
          slug: info.row.original.slug,
        },
      });

      const handleEditASpace = async (spaceId: string, isFeatured: boolean) => {
        const tostId = notificationLoading();
        try {
          await editASpace({
            variables: {
              data: {
                editId: spaceId,
                editableObject: { isFeatured: isFeatured },
              },
            },
            update: (cache, { data }) => {
              const dataAllSpaces = cache.readQuery({
                query: GET_ALL_SPACES_FOR_ADMIN,
                variables: { input: { page: pageIndex, limit: pageSize } },
              });

              if (!dataAllSpaces?.getAllSpacesForAdmin) return;
              cache.writeQuery({
                query: GET_ALL_SPACES_FOR_ADMIN,
                variables: { input: { page: pageIndex, limit: pageSize } },
                data: {
                  getAllSpacesForAdmin: {
                    ...dataAllSpaces?.getAllSpacesForAdmin,
                    spaces: dataAllSpaces.getAllSpacesForAdmin.spaces?.map(
                      (space) =>
                        space.slug === spaceId
                          ? { ...space, isFeatured }
                          : space,
                    ),
                  },
                },
              });
            },
          });
          notificationUpdate(tostId, "Updated successfully", "success");
        } catch (error) {
          notificationUpdate(tostId, "Failed to Update", "error");
        }
      };

      const handleRemoveASpace = async (spaceId: string) => {
        const tostId = notificationLoading();
        try {
          await removeASpace({
            variables: { spaceId },
            update: (cache, { data }) => {
              const dataAllSpaces = cache.readQuery({
                query: GET_ALL_SPACES_FOR_ADMIN,
                variables: { input: { page: pageIndex, limit: pageSize } },
              });

              if (!dataAllSpaces?.getAllSpacesForAdmin) return;
              cache.writeQuery({
                query: GET_ALL_SPACES_FOR_ADMIN,
                variables: { input: { page: pageIndex, limit: pageSize } },
                data: {
                  getAllSpacesForAdmin: {
                    ...dataAllSpaces?.getAllSpacesForAdmin,
                    spaces: dataAllSpaces.getAllSpacesForAdmin.spaces.filter(
                      (space) => space.slug !== spaceId,
                    ),
                  },
                },
              });
            },
          });
          notificationUpdate(tostId, "Removed successfully", "success");
        } catch (error) {
          notificationUpdate(tostId, "Failed to remove", "error");
        }
      };

      return (
        <Options
          onDelete={() => handleRemoveASpace(info.row.original.slug)}
          onEdit={() => router.push(route)}
          moreMenu={[
            {
              title: "Featured",
              icon: faStar,
              isSelected: info?.row.original?.isFeatured ? true : false,
              handler: () =>
                handleEditASpace(
                  info?.row?.original?.slug,
                  info?.row.original?.isFeatured ? false : true,
                ),
            },
          ]}
        />
      );
    },
    header: () => "",
    size: 50,
  }),
];
