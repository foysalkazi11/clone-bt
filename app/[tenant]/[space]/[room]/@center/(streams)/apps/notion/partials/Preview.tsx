"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faBarsStaggered,
  faEllipsisV,
  faFolders,
} from "@fortawesome/pro-regular-svg-icons";
import { useUser } from "context/Auth.context";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { NOTION } from "data/apps";
import { useShelves } from "hooks/api/useShelf";
import useNavigation from "hooks/useNavigation";
import axios from "library/axios";
import React, { Fragment } from "react";
import { NotionRenderer } from "react-notion-x";
import routes from "routes";

interface PreviewProps {
  pageId: string;
  notionToken: string;
  recordMap: any;
}
const Preview = (props: PreviewProps) => {
  const { pageId, recordMap, notionToken } = props;
  const { id: space } = useSpace();
  const { slug: room } = useRoom();
  const navigation = useNavigation();

  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const shelves = useShelves();
  if (!recordMap) return <h2>Fetching...</h2>;

  return (
    <Fragment>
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
                  axios.post(
                    "notion/add-shelf",
                    {
                      page: pageId,
                      archiveId: folder._id,
                    },
                    {
                      headers: {
                        Authorization: token,
                        Tenant: tenant,
                        "x-notion-access-token": notionToken,
                      },
                    },
                  );
                },
              })),
            },
            {
              title: "Add to Stream",
              icon: faBarsStaggered,
              handler: () => {
                axios.post(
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
                      "x-notion-access-token": notionToken,
                    },
                  },
                );
              },
            },
          ]}
        >
          <IconButton icon={faEllipsisV} size={24} />
        </Menu>
      </Actionbar>
      <NotionRenderer recordMap={recordMap} fullPage={true} darkMode={false} />
    </Fragment>
  );
};

export default Preview;
