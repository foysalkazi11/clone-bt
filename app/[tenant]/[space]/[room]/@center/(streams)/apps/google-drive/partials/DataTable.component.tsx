/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { Fragment } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import styles from "./Datable.module.scss";
import Viewer, { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import { format } from "date-fns";
import Menu from "@atomic/atoms/Menu/Menu.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV } from "@fortawesome/pro-light-svg-icons";
import {
  faBarsStaggered,
  faDownload,
  faFolders,
} from "@fortawesome/pro-regular-svg-icons";
import { MediaTypeEnum } from "@type/graphql";
import { useShelves } from "hooks/api/useShelf";
import { useParams, useSearchParams } from "next/navigation";
import axios from "library/axios";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { toastError, toastSuccess } from "library/toast";

type DataTableProps = {
  files: FileData[];
};

interface FileData {
  fileExtension: string;
  mimeType: string;
  webViewLink: string;
  webContentLink: string;
  size: string;
  id: string;
  name: string;
  createdTime: string;
  iconLink: string;
  thumbnailLink: string;
}

const DataTable = ({ files }: DataTableProps) => {
  const modal = useModal();
  const table = useReactTable({
    data: files || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Fragment>
      <Viewer {...modal} />
      <table className={styles.table}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell, index) => (
                <td
                  key={cell.id}
                  onClick={() =>
                    index === 0
                      ? modal.onShow({
                          _id: row.original.id,
                          name: row.original.name,
                          url: row.original.webViewLink.replace(
                            "/view",
                            "/preview",
                          ),
                          type: row.original.mimeType,
                          mediaType: MediaTypeEnum.Link,
                          image: row.original.thumbnailLink,
                          linkMetaData: {
                            canEmbed: true,
                            platform: {
                              name: "Google Drive",
                              favicon: row.original.iconLink,
                            },
                          },
                        })
                      : null
                  }
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Fragment>
  );
};

export default DataTable;

const columnHelper = createColumnHelper<FileData>();
const columns = [
  columnHelper.accessor("name", {
    header: "Name",
    size: 50,
    cell: (cell) => {
      return (
        <div className={styles.row__name}>
          <img src={cell.row.original.iconLink} alt="icon" />
          <h3>{cell.getValue()}</h3>
        </div>
      );
    },
  }),
  columnHelper.accessor("mimeType", {
    header: "Type",
    cell: (info) => getType(info.getValue()),
  }),
  columnHelper.accessor("createdTime", {
    header: "Date",
    cell: (info) => format(new Date(info.getValue()), "MMM d, yyyy"),
  }),
  columnHelper.accessor("size", {
    header: "Size",
    cell: (info) => formatBytes(+info.getValue()),
  }),
  columnHelper.accessor("webContentLink", {
    header: "",
    cell: (info) => {
      const params = useParams<Params>();
      const searchParams = useSearchParams();
      const shelves = useShelves();
      const { token } = useUser();
      const { slug: tenant } = useTenant();

      return (
        <Menu
          items={[
            {
              title: "Add to Shelf",
              icon: faFolders,
              submenu: shelves.map((folder) => ({
                title: folder.archiveName,
                icon: faFolders,
                isSelected: false,
                handler: () => {
                  axios
                    .post(
                      "google-drive/add-shelf",
                      {
                        fileId: info.row.original.id,
                        shelfId: folder._id,
                        space: params.space,
                      },
                      {
                        headers: {
                          Authorization: token,
                          Tenant: tenant,
                          "x-service-account-id": searchParams.get("email"),
                        },
                      },
                    )
                    .then(() => {
                      toastSuccess("File added to the shelf");
                    })
                    .catch(() => {
                      toastError(
                        "File could not be added to the shelf. Please try again.",
                      );
                    });
                },
              })),
            },
            {
              title: "Add to Stream",
              icon: faBarsStaggered,
              handler: () => {
                axios
                  .post(
                    "google-drive/add-stream",
                    {
                      fileId: info.row.original.id,
                      space: params.space,
                    },
                    {
                      headers: {
                        Authorization: token,
                        Tenant: tenant,
                        "x-service-account-id": searchParams.get("email"),
                      },
                    },
                  )
                  .then(() => {
                    toastSuccess("File added to the stream");
                  })
                  .catch(() => {
                    toastError(
                      "File could not be added to the stream. Please try again.",
                    );
                  });
              },
            },
            {
              title: "Download",
              icon: faDownload,
              url: info.getValue(),
            },
          ]}
        >
          <IconButton icon={faEllipsisV} size={24} />
        </Menu>
      );
    },
  }),
];

function formatBytes(bytes: number) {
  if (bytes === 0) return "0 Bytes"; // Handle zero case

  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  const formattedBytes = Math.round(
    parseFloat((bytes / Math.pow(1024, i)).toFixed(2)),
  );

  return `${formattedBytes} ${sizes[i]}`;
}

function getType(mimeType: string) {
  if (mimeType.includes("application/vnd.google-apps.")) {
    return mimeType.replace("application/vnd.google-apps.", "");
  } else {
    return mimeType;
  }
}
