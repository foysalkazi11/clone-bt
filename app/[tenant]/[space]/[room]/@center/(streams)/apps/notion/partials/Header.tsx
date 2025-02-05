"use client";
import { useMutation } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import generateMessageOfLink from "@atomic/molecules/Editor/Message/utils/generateLink";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import usePostMessage from "@atomic/organism/Threads/hooks/usePost";
import useUpdateCacheMessage from "@atomic/organism/Threads/hooks/useUpdateCacheMessage";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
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
import { addons } from "library/axios";
import { toastSuccess, toastError } from "library/toast";
import { uniqueId } from "lodash";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import routes from "routes";
import { generate } from "rxjs";
import addContentToStream from "utils/storage/addContentToStream";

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
  const router = useRouter();
  const navigation = useNavigation();
  const params = useParams<Params>();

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
    const { data } = await addons.get(`/notion/page/${pageId}`, {
      headers: {
        Authorization: token,
        Tenant: tenant,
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
              title: folder.archiveInfo.archiveName,
              icon: faFolders,
              handler: async () => {
                const page = await getPage();
                const previewUrl = `${page.url}?pId=${page.id}&&wId=${workspace}`;
                await addToShelf({
                  variables: {
                    input: {
                      archiveId: folder._id,
                      files: [
                        {
                          image:
                            "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/apps/notion",
                          mediaType: MediaTypeEnum.Link,
                          name: page.name,
                          url: page.url,
                          previewUrl: previewUrl,
                          platform: {
                            favicon: page.icon,
                          },
                          linkMetaData: {
                            canEmbed: true,
                            platform: {
                              name: page.name,
                              favicon: page.icon,
                            },
                          },
                        },
                      ],
                    },
                  },
                });
              },
            })),
          },
          {
            title: "Add to Stream",
            icon: faBarsStaggered,
            handler: async () => {
              const page = await getPage();
              const isRoom = params?.room !== "room";
              const isMeetup = params?.meetup
                ? params?.meetup !== "meetup"
                : false;

              const previewUrl = `${page.url}?pId=${page.id}&&wId=${workspace}`;
              const uid = addContentToStream({
                image:
                  "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/apps/notion",
                downloadUrl: page.cover,
                previewUrl: previewUrl,
                mediaType: MediaTypeEnum.Link,
                name: page.name,
                url: page.url,
                linkMetaData: {
                  canEmbed: true,
                  platform: {
                    name: page.name,
                    favicon: page.icon,
                  },
                },
              });
              router.push(
                navigation.toSpace(
                  {
                    page: routes.library.apps,
                    queryParams: {
                      [SearchParams.MESSAGE_SHARE_POINTER]: uid,
                    },
                  },
                  isRoom,
                  isMeetup,
                ),
              );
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
