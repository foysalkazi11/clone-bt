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

const columnHelper = createColumnHelper<GetAllSpacesForAdminQuery["getAllSpacesForAdmin"]["spaces"][number]>();

export const columns = [
  columnHelper.accessor("name", {
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const navigation = useNavigation();
      return (
        <Link
          href={navigation.toSpace({
            page: routes.settings.space.spaces,
            extension: ["create-space"],
            queryParams: {
              slug: info.row.original.slug,
            },
          })}
          className={styles.settings__button}
        >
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
  columnHelper.accessor("_id", {
    cell: (info) => "23",
    header: () => "Participants",
  }),
  columnHelper.accessor("_id", {
    cell: (info) => "253",
    header: () => "Engagement",
  }),
  columnHelper.accessor("_id", {
    cell: (info) => "453",
    header: () => "Visitation",
  }),

  columnHelper.accessor("_id", {
    enableSorting: false,
    cell: (info) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      //   const [show, setShow] = useState(false);
      return (
        <Fragment>
          <button
            className={styles.menu}
            //   onClick={() => setShow(true)}
          >
            <Icon icon={faEllipsisH} />
          </button>
        </Fragment>
      );
    },
    header: () => "",
    size: 50,
  }),
];
