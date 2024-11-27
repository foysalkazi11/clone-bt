"use client";
import { useMutation } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import generateMessageOfLink from "@atomic/molecules/Editor/Message/utils/generateLink";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import usePostMessage from "@atomic/organism/Threads/hooks/usePost";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import {
  faFolders,
  faBarsStaggered,
  faEllipsisV,
} from "@fortawesome/pro-light-svg-icons";
import { CREATE_NEW_MEDIA_DATA } from "@graphql/shelf.graphql";
import { CREATE_POST } from "@graphql/thread.graphql";
import { MediaTypeEnum } from "@type/graphql";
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
import { generate } from "rxjs";

type IPageMetaData = {
  id: string;
  name: string;
  createdTime: string;
  cover: string;
  icon: string;
  url: string;
};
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
  const handleToUpdateCacheMessage = useUpdateCacheMessage();

  const [addToStream] = useMutation(CREATE_POST, {
    update(cache, { data }) {
      if (!data || !data?.createMessage) return;
      handleToUpdateCacheMessage(cache, data?.createMessage);
    },
  });
  const [addToShelf] = useMutation(CREATE_NEW_MEDIA_DATA);

  const getPage = async () => {
    const { data } = await axios.get(`/notion/page/${pageId}`, {
      headers: {
        Authorization: token,
        "x-service-account-id": workspace,
      },
    });
    return data.data as IPageMetaData;
  };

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
              handler: async () => {
                const page = await getPage();
                await addToShelf({
                  variables: {
                    input: {
                      archiveId: folder._id,
                      files: [
                        {
                          image: page.cover,
                          mediaType: MediaTypeEnum.Link,
                          name: page.name,
                          url: page.url,
                        },
                      ],
                    },
                  },
                });
                // axios
                //   .post(
                //     "notion/add-shelf",
                //     {
                //       page: pageId,
                //       archiveId: folder._id,
                //     },
                //     {
                //       headers: {
                //         Authorization: token,
                //         Tenant: tenant,
                //         "x-service-account-id": workspace,
                //       },
                //     },
                //   )
                //   .then(() => {
                //     toastSuccess("Notion page added to the shelf");
                //   })
                //   .catch(() => {
                //     toastError(
                //       "Notion page could not be added to the shelf. Please try again.",
                //     );
                //   });
              },
            })),
          },
          {
            title: "Add to Stream",
            icon: faBarsStaggered,
            handler: async () => {
              const page = await getPage();
              const content = generateMessageOfLink(page.url);
              await addToStream({
                variables: {
                  input: {
                    space: space,
                    room: room,
                    content: content,
                    plainContent: page.url,
                    files: [
                      {
                        image: page.cover,
                        downloadUrl: page.cover,
                        mediaType: MediaTypeEnum.Link,
                        name: page.name,
                        url: page.url,
                        linkMetaData: {
                          title: page.name,
                        },
                      },
                    ],
                  },
                },
              });
              // axios
              //   .post(
              //     "notion/add-stream",
              //     {
              //       page: pageId,
              //       space,
              //       room,
              //     },
              //     {
              //       headers: {
              //         Authorization: token,
              //         Tenant: tenant,
              //         "x-service-account-id": workspace,
              //       },
              //     },
              //   )
              //   .then(() => {
              //     toastSuccess("Notion page added to the stream");
              //   })
              //   .catch(() => {
              //     toastError(
              //       "Notion page could not be added to the stream. Please try again.",
              //     );
              //   });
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
