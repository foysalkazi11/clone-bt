"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faFolders,
  faBarsStaggered,
  faEllipsisV,
} from "@fortawesome/pro-light-svg-icons";
import { useUser } from "context/Auth.context";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { NOTION } from "data/apps";
import { useShelves } from "hooks/api/useShelf";
import useNavigation from "hooks/useNavigation";
import axios from "library/axios";
import { toastSuccess, toastError } from "library/toast";
import React from "react";
import routes from "routes";

interface HeaderProps {
  pageId: string;
  workspace: string;
}
const Header = ({ pageId, workspace }: HeaderProps) => {
  const { id: space } = useSpace();
  const { slug: room } = useRoom();
  const navigation = useNavigation();

  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const shelves = useShelves();

  return (
    <Actionbar
      title={NOTION.name}
      image={NOTION.image}
      onBack={() => navigation.toSpace({ page: routes.library.apps })}
    >
      <Menu
        items={[
          {
            title: "Add to Shelf",
            icon: faFolders,
            submenu: shelves.map((folder) => ({
              title: folder.archiveName,
              icon: faFolders,
              handler: () => {
                axios
                  .post(
                    "notion/add-shelf",
                    {
                      page: pageId,
                      archiveId: folder._id,
                    },
                    {
                      headers: {
                        Authorization: token,
                        Tenant: tenant,
                        "x-service-account-id": workspace,
                      },
                    },
                  )
                  .then(() => {
                    toastSuccess("Notion page added to the shelf");
                  })
                  .catch(() => {
                    toastError(
                      "Notion page could not be added to the shelf. Please try again.",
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
                  "notion/add-stream",
                  {
                    page: pageId,
                    space,
                    room,
                  },
                  {
                    headers: {
                      Authorization: token,
                      Tenant: tenant,
                      "x-service-account-id": workspace,
                    },
                  },
                )
                .then(() => {
                  toastSuccess("Notion page added to the stream");
                })
                .catch(() => {
                  toastError(
                    "Notion page could not be added to the stream. Please try again.",
                  );
                });
            },
          },
        ]}
      >
        <IconButton icon={faEllipsisV} size={24} />
      </Menu>
    </Actionbar>
  );
};

export default Header;
