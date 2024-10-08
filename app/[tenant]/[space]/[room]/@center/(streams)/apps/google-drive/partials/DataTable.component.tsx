"use client";
import React, { useEffect, useState } from "react";
import {
  createColumnHelper,
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import styles from "./Datable.module.scss";
import docsImg from "./icons/docs.png";
import sheetImg from "./icons/sheet.png";
import formsImg from "./icons/forms.png";
import slidesImg from "./icons/slides.png";
import Menu from "@atomic/atoms/Menu/Menu.component";
import {
  faArrowDownToLine,
  faBarsStaggered,
  faClipboard,
  faEllipsisV,
  faFolders,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import useShelf, { useShelves } from "hooks/api/useShelf";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import routes from "routes";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { useSpace } from "context/Space.context";
import { MediaTypeEnum } from "@type/graphql";
import Viewer, { useModal } from "@atomic/molecules/Docviewer/Viewer.component";

const getIconForType = (type: string) => {
  switch (type) {
    case "Doc":
      return (
        <img
          src={docsImg.src}
          alt="icon"
          style={{ width: "16px", height: "22px" }}
        />
      );
    case "Slide":
      return (
        <img
          src={slidesImg.src}
          alt="icon"
          style={{ width: "16px", height: "22px" }}
        />
      );
    case "Sheet":
      return (
        <img
          src={sheetImg.src}
          alt="icon"
          style={{ width: "16px", height: "22px" }}
        />
      );
    case "Form":
      return (
        <img
          src={formsImg.src}
          alt="icon"
          style={{ width: "16px", height: "22px" }}
        />
      );
    default:
      return (
        <img
          src={sheetImg.src}
          alt="icon"
          style={{ width: "16px", height: "22px" }}
        />
      );
  }
};

type DataTableProps = {
  url: string;
};

interface FileData {
  _id: string;
  name: string;
  type: "Docs" | "Sheets" | "Slides" | "Forms";
  createdAt: string;
  size: string;
  mediaType: MediaTypeEnum;
  url: string;
  downloadUrl: string;
}

const DataTable = (props: DataTableProps) => {
  const [files, setFiles] = useState<FileData[]>();
  const [loading, setLoading] = useState(true);
  const shelves = useShelves();
  const navigation = useNavigation();
  const {
    isHome,
    space: { _id, slug },
  } = useSpace();
  const modal = useModal();

  const params = useParams<{
    archiveId: string;
    space: string;
    spaceType: string;
    tenant: string;
    room: string;
    meetup: string;
  }>();

  const toggleShelf = useShelf(shelves);

  const fetchFiles = async () => {
    try {
      const res = await fetch(props.url, {
        method: "GET",
        headers: {
          acc: "ya29.a0AcM612zq7tZeFmH_uq9PgkgoWJa9i_d7DPA7p2MGGhOftPTS83p3nKJSjvvTA3ZwsvoCxebXeazjlyDUnmG4clMj2oTmAhUhivZrJYUMMkoX7OCv9KibdtGupo2Dvxw3gZ8RPyKCD5_kuCCfgPr96bxgB_hUVX1-8cgaCgYKAZ4SARASFQHGX2MiSohhhUQYyQ162IAa3FDj0g0170",
        },
      });
      const data: FileData = await res.json();

      // Append files if there is a nextPageToken (for pagination)
      // @ts-ignore
      setFiles(data);
      // setLoading(false)
      console.log("files", files);
    } catch (error) {
      console.error("Error fetching files:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch when the component mounts
  useEffect(() => {
    fetchFiles();
  }, []);

  const columnHelper = createColumnHelper();

  const columns = [
    columnHelper.accessor("name", {
      header: "Name",
      cell: (info) => (
        <div className={styles.name_cell}>
          {getIconForType(
            // @ts-ignore
            info.row.original.type,
          )}
          <span>{info.getValue()}</span>
        </div>
      ),
    }),
    columnHelper.accessor("type", {
      header: "Type",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("createdAt", {
      header: "Date",
      cell: (info) => info.getValue(),
    }),
    columnHelper.accessor("size", {
      header: "Size",
      cell: (info) => {
        return (
          <div>
            <Viewer {...modal} />
          </div>
        );
      },
    }),
    columnHelper.accessor("menu", {
      header: "",
      cell: (info) => {
        // @ts-ignore
        const file: FileData = info.row.original;
        // console.log("file", file)
        return (
          <div>
            <Menu
              items={[
                ...(shelves?.length
                  ? [
                      {
                        title: "Add to Shelf",
                        icon: faFolders,
                        submenu: shelves.map((folder) => ({
                          title: folder.archiveName,
                          icon: faFolders,
                          // isSelected: folder.files?.includes(file._id || ""),
                          handler: () => {
                            // if(file.size > )
                          },

                          // toggleShelf(
                          //   {
                          //     files: [
                          //       {
                          //         _id: file._id!,
                          //         mediaType: file.mediaType,
                          //         spaceId: _id || "",
                          //         createdAt: file.createdAt,
                          //         // roomId: roomInfo?._id,
                          //         url: file.url,
                          //         name: file.name,
                          //         title: file.name || "",
                          //         image: "",
                          //         size: file.size,
                          //       },
                          //     ],
                          //     archiveId: folder._id,
                          //     spaceId: slug,
                          //   },
                          //   "ADD",
                          //   // @ts-ignore
                          //   [file],
                          // ),
                        })),
                      },
                    ]
                  : []),
                ...(isHome
                  ? []
                  : [
                      {
                        icon: faBarsStaggered,
                        title: "Add To Stream",
                        url: navigation.toSpace({
                          page: routes.library.contents,
                          space: slug,
                          queryParams: {
                            [SearchParams.MESSAGE_SHARE_POINTER]: file._id,
                          },
                        }),
                      },
                    ]),
                file.mediaType === MediaTypeEnum.Link
                  ? {
                      icon: faClipboard,
                      title: "Copy Link",
                      handler() {
                        navigator.clipboard.writeText(file.url ?? "");
                      },
                    }
                  : {
                      icon: faArrowDownToLine,
                      title: "Download",
                      url: file.downloadUrl || file.url || "",
                      downloadable: true,
                    },
              ]}
            >
              <IconButton
                variant="fade"
                icon={faEllipsisV}
                size={20}
                iconSize={16}
              />
            </Menu>
          </div>
        );
      },
    }),
  ];

  const table = useReactTable({
    data: files || [],
    // @ts-ignore
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className={styles.data_table}>
      <table>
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
        {loading ? (
          <p>Loading...</p>
        ) : (
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
};

export default DataTable;
