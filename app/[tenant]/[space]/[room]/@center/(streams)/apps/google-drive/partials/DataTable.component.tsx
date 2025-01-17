/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { Fragment, useCallback } from "react";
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
import { MediaTypeEnum, MediaFileInput } from "@type/graphql";
import { useShelves } from "hooks/api/useShelf";
import { useParams, useSearchParams } from "next/navigation";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { toastError, toastSuccess } from "library/toast";
import getFile from "../utils/getFile";
import { useMutation } from "@apollo/client";
import { CREATE_NEW_MEDIA_DATA } from "@graphql/shelf.graphql";
import shareFile from "../utils/shareFile";
import generateMessageOfLink from "@atomic/molecules/Editor/Message/utils/generateLink";
import { CREATE_POST } from "@graphql/thread.graphql";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { modifyGoogleDriveLink } from "../utils/driveFile";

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

  const { token } = useUser();
  const params = useParams<Params>();
  const { slug: tenant } = useTenant();
  const searchParams = useSearchParams();

  const shelves = useShelves();
  const handleToUpdateCacheMessage = useUpdateCacheMessage();
  const [addToStream] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      handleToUpdateCacheMessage(cache, data?.createMessage);
    },
  });
  const [addToShelf] = useMutation(CREATE_NEW_MEDIA_DATA);

  const space = params.space;
  const room = params.room === "room" ? "" : params.room;

  const addFileToShelf = useCallback(
    async (folderId: string, fileId: string, fileIcon: string) => {
      const account = searchParams.get("email");
      if (!account) return;
      try {
        const file = await getFile(fileId, { token, account, tenant });
        const modifiedUrl = await modifyGoogleDriveLink(file.url, "preview");
        file.url = modifiedUrl;

        const fileInput: MediaFileInput = {
          image: file.image,
          downloadUrl: file.url,
          mediaType: MediaTypeEnum.Link,
          name: file.name,
          url: modifiedUrl,
          size: file.size,
          linkMetaData: {
            title: file.name,
            canEmbed: true,
            platform: {
              name: "Google Drive",
              favicon: fileIcon,
            },
          },
        };

        await addToShelf({
          variables: {
            input: {
              archiveId: folderId,
              files: [fileInput],
            },
          },
        });

        await shareFile({
          fileId,
          context: {
            space: space,
            room: room,
          },
          headers: {
            token,
            account,
            tenant,
          },
        });

        toastSuccess("File added to the shelf");
      } catch (error) {
        toastError("File could not be added to the shelf. Please try again.");
      }
    },
    [addToShelf, room, searchParams, space, tenant, token],
  );

  const addFileToStream = useCallback(
    async (row: FileData) => {
      const fileId = row.id;
      const account = searchParams.get("email");
      if (!account) return;

      try {
        const file = await getFile(fileId, { token, account, tenant });
        const modifiedUrl = await modifyGoogleDriveLink(file.url, "preview");
        // console.log("MODIFIED URL", modifiedUrl);
        const content = generateMessageOfLink(file.url);
        // console.log("File info", file);
        await addToStream({
          variables: {
            input: {
              space: space,
              room: room,
              content: content,
              plainContent: file.url,
              files: [
                {
                  image: file.image,
                  downloadUrl: file.image,
                  mediaType: MediaTypeEnum.Link,
                  name: file.name,
                  url: modifiedUrl,
                  size: file.size,
                  linkMetaData: {
                    title: file.name,
                    platform: {
                      name: "Google Drive",
                      favicon: row.iconLink,
                    },
                    canEmbed: true,
                  },
                },
              ],
            },
          },
        });

        await shareFile({
          fileId,
          context: {
            space: space,
            room: room,
          },
          headers: {
            token,
            account,
            tenant,
          },
        });

        toastSuccess("File added to the stream");
      } catch (error) {
        console.log(error);
        toastError("File could not be added to the stream. Please try again.");
      }
    },
    [addToStream, room, searchParams, space, tenant, token],
  );

  const table = useReactTable({
    data: files || [],
    columns: getColumns(shelves, addFileToShelf, addFileToStream),
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Fragment>
      <Viewer
        {...modal}
        onAddToShelf={(folderId, fileId, file) =>
          addFileToShelf(
            folderId,
            fileId,
            file?.linkMetaData?.platform?.favicon ||
              "https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png",
          )
        }
      />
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
const getColumns = (
  shelves: any[],
  addFileToShelf: (folderId: string, fileId: string, fileIcon: string) => void,
  addFileToStream: (file: FileData) => void,
) => [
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
      return (
        <Menu
          items={[
            {
              title: "Add to Shelf",
              icon: faFolders,
              hide: shelves.length === 0,
              submenu: shelves.map((folder) => ({
                title: folder.archiveInfo.archiveName,
                icon: faFolders,
                isSelected: false,
                handler: () =>
                  addFileToShelf(
                    folder._id,
                    info.row.original.id,
                    info.row.original.iconLink,
                  ),
              })),
            },
            {
              title: "Add to Stream",
              icon: faBarsStaggered,
              handler: () => addFileToStream(info.row.original),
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
const types = [
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
function getType(mimeType: string) {
  if (mimeType.includes("application/vnd.google-apps.")) {
    return mimeType.replace("application/vnd.google-apps.", "");
  } else if (types.includes(mimeType)) {
    const mimeTypeSplit = mimeType.split(".");
    return mimeTypeSplit[mimeTypeSplit.length - 1];
  } else {
    return mimeType;
  }
}
