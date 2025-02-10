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
import Viewer, {
  ContentFragment,
  useModal,
} from "@atomic/molecules/Docviewer/Viewer.component";
import { format } from "date-fns";
import Menu from "@atomic/atoms/Menu/Menu.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV } from "@fortawesome/pro-light-svg-icons";
import {
  faBarsStaggered,
  faDownload,
  faFolders,
} from "@fortawesome/pro-regular-svg-icons";
import {
  MediaTypeEnum,
  MediaFileInput,
  ContentFragment as Content,
} from "@type/graphql";
import { useShelves } from "hooks/api/useShelf";
import { useParams, useRouter, useSearchParams } from "next/navigation";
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
import addContentToStream from "utils/storage/addContentToStream";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import getPreviewLink from "../utils/getPreviewLink";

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
  const router = useRouter();
  const navigation = useNavigation();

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
    async (folderId: string, file: ContentFragment) => {
      const account = searchParams.get("email");
      if (!account) return;
      try {
        await addToShelf({
          variables: {
            input: {
              archiveId: folderId,
              files: [file],
            },
          },
        });

        await shareFile({
          fileId: file._id,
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
      const isRoom = params?.room !== "room";
      const isMeetup = Boolean(params.meetup);

      const account = searchParams.get("email");
      if (!account) return;

      try {
        const metadata = getDriveMetaInfo(row);
        const shareId = addContentToStream(metadata);
        router.push(
          navigation.toSpace(
            {
              page: routes.library.apps,
              queryParams: {
                [SearchParams.MESSAGE_SHARE_POINTER]: shareId,
              },
            },
            isRoom,
            isMeetup,
          ),
        );
      } catch (error) {
        console.log(error);
        toastError("File could not be added to the stream. Please try again.");
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [navigation, router, searchParams, tenant, token],
  );

  const table = useReactTable({
    data: files || [],
    columns: getColumns(shelves, addFileToShelf, addFileToStream),
    getCoreRowModel: getCoreRowModel(),
  });

  function addShelf(file: Content) {}
  return (
    <Fragment>
      <Viewer {...modal} onAddToShelf={addFileToShelf} />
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
                  onClick={() => {
                    if (index !== 0) return;
                    const metadata = getDriveMetaInfo(row.original);
                    modal.onShow(metadata as ContentFragment);
                  }}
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

function getDriveMetaInfo(file: FileData): Content {
  const fileType = getType(file.mimeType);
  const previewLink = getPreviewLink(file.webViewLink);
  return {
    name: file.name,
    url: previewLink,
    type: fileType,
    mediaType: MediaTypeEnum.Link,
    image: file.thumbnailLink,
    size: file.size,
    linkMetaData: {
      canEmbed: true,
      platform: {
        name: "Google Drive",
        favicon: file.iconLink,
      },
    },
  };
}

const columnHelper = createColumnHelper<FileData>();
const getColumns = (
  shelves: any[],
  addFileToShelf: (
    folderId: string,
    fileId: string,
    fileIcon: string,
    file: FileData,
  ) => void,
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
                    info.row.original,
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
