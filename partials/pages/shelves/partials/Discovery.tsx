"use client";

import { useMutation, useQuery } from "@apollo/client";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faFolders, faLock, faPlus } from "@fortawesome/pro-solid-svg-icons";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import React, { Fragment, useState } from "react";
import {
  AccessStatus,
  ArchiveTypeEnum,
  GetArchivesQuery,
  InviteType,
  SpaceAccessEnum,
} from "@type/graphql";
import {
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { FlowDict } from "data/shelf";
import { getAvatarPath } from "configs/images";
import { useTenant } from "context/Tenant.context";
import { useSearchParams, useRouter, useParams } from "next/navigation";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useSpace } from "context/Space.context";
import AddToArchive from "app/[tenant]/[space]/[room]/@sidemenu/partials/utils/Archive";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePanel } from "context/Panel.context";
import { useUser } from "context/Auth.context";
import { theme } from "configs/themes";
import { SEND_JOIN_REQUEST } from "@graphql/component/Authorization.graphql";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import TippyTooltip from "library/tippy";
import getEntitySource from "utils/server/getSource";
import { useMeetupContext } from "context/Meetup.context";
import { COLLECTIONS, getUsers } from "@atomic/pages/toolbox/posts/data/filter";
import { useBlogFilters } from "@atomic/pages/toolbox/posts/hooks/useBlogFilter";
import Select from "@atomic/pages/toolbox/tasks/partials/forms/Select";
import DateRangePicker from "@atomic/ui/forms/date-range";
import { GET_USER_LIST } from "@graphql/user.graphql";
import { useShelfFilters } from "../hooks/useShelfFilters";
import getContentTypes from "../utils/getContentType";

type TShelf = GetArchivesQuery["getAllSpaceArchives"][number];
const ArchiveDiscovery = () => {
  const { filters, dispatch } = useShelfFilters();

  const { slug } = useTenant();
  const { id: spaceId } = useSpace();
  const { id: userId } = useUser();

  const { closePanel } = usePanel();
  const isMobile = useMediaQuery("md");

  const router = useRouter();
  const navigate = useNavigation();
  const params = useParams<Params & { archiveId: string }>();
  const searchParams = useSearchParams();
  const activeArchiveId = params.archiveId || searchParams.get("archiveId");
  const isRoom = params?.room !== "room";
  const { scheduleMeetId } = useMeetupContext();
  const chatId = searchParams?.get("chatId");

  const [requestingShelf, setRequestingShelf] = useState<TShelf | null>(null);
  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      input: {
        spaceId,
        personalMessageId: params.chat || chatId ? userId : "",
        roomSlug: isRoom ? params?.room : "",
        meetId: scheduleMeetId,
      },
    },
  });
  const { data: users } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: params.space,
        roomId: params.room !== "" ? params.room : "",
        getAll: true,
      },
    },
  });

  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST);
  const onJoinPrivateSpace = (notes: string) => {
    onRequestPrivate({
      variables: {
        input: {
          inviteType: InviteType.Shelf,
          spaceId,
          shelfVersionId: requestingShelf?._id,
          note: notes,
        },
      },
      update: (cache) => {
        cache.modify({
          id: `ShelfVersion:${requestingShelf?._id}`,
          fields: {
            accessStatus: () => AccessStatus.Pending,
          },
        });
      },
    });
  };
  return (
    <Fragment>
      <RequestAccess
        name={requestingShelf?.archiveInfo.archiveName}
        type="Shelf"
        show={requestingShelf !== null}
        onSubmit={onJoinPrivateSpace}
        hideModal={() => setRequestingShelf(null)}
      />
      <Actionbar title="Shelves">
        <AddToArchive />
      </Actionbar>
      <section className="p-6 lg:px-10 lg:py-10">
        <div className="relative flex flex-wrap gap-4 mb-8">
          <DateRangePicker
            inputClassName="py-2 px-4 rounded-full"
            placeholder="Date"
            value={filters.date}
            onChange={(date) => dispatch({ type: "SET_DATE", payload: date })}
          />
          <Select
            className="py-2 px-4 bg-gray-100 text-gray-400 rounded-full"
            placeholder="User"
            options={getUsers(users)}
            value={filters.user}
            onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
          />
          <Select
            className="py-2 px-4 bg-gray-100 text-gray-400 rounded-full"
            placeholder="Type"
            options={getContentTypes()}
            value={filters.user}
            onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
          />
          <Select
            multiple
            maxDisplayItems={1}
            placeholder="Tags"
            // value={filters.user}
            // onChange={(user) => dispatch({ type: "SET_USER", payload: user })}
            options={getContentTypes()}
            className="py-2 px-4 bg-gray-100 text-gray-400 rounded-full"
          />
        </div>
        <div className="p-2 pb-4 relative border border-gray-200 rounded-lg">
          <table className="w-full border-separate border-spacing-0">
            <thead className="h-4">
              <tr>
                <th className="relative text-left font-semibold text-sm whitespace-nowrap bg-white pl-6 min-w-[6.25rem]">
                  <span className="absolute -top-5 bg-white px-1.5">
                    Shelf Name
                  </span>
                </th>
                <th className="relative text-left font-semibold text-sm whitespace-nowrap bg-white min-w-[3.75rem]">
                  <span className="absolute -top-5 bg-white px-1.5">Flow</span>
                </th>
                <th className="relative text-left font-semibold text-sm whitespace-nowrap bg-white min-w-[3.75rem]">
                  <span className="absolute -top-5 bg-white px-1.5">
                    Content
                  </span>
                </th>
                <th className="relative text-left font-semibold text-sm whitespace-nowrap bg-white pr-6">
                  <span className="absolute -top-5 bg-white px-1.5">Owner</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.getAllSpaceArchives.map((shelf) => {
                const isPrivate =
                  shelf.settings.archiveAccess === SpaceAccessEnum.Private;
                const accessStatus = shelf.accessStatus;
                const isActive = shelf._id === activeArchiveId;

                return (
                  <tr
                    key={shelf._id}
                    className={`border-b border-[var(--background-dark)] transition-colors cursor-pointer select-none hover:bg-[var(--background-dark)] ${
                      isActive ? "bg-[var(--background-dark)]" : ""
                    }`}
                    onClick={() => {
                      if (isPrivate && accessStatus === null) {
                        return setRequestingShelf(shelf);
                      }
                      if (isMobile) {
                        closePanel("right");
                      }
                      if (activeArchiveId === shelf._id) {
                        router.push(
                          navigate.toSpace({
                            page: routes.library.shelves,
                            extension: [""],
                            keepContext: true,
                            keepConversationContext: true,
                          }),
                        );
                      } else {
                        router.push(
                          navigate.toSpace({
                            page: routes.library.shelves,
                            extension: [shelf._id],
                            keepContext: true,
                            keepConversationContext: true,
                          }),
                        );
                      }
                    }}
                  >
                    <td className="py-2">
                      <h4 className="flex items-center gap-2 text-sm pl-6 min-w-[6.25rem]">
                        <span className="text-[var(--primary)]">
                          <Icon
                            icon={
                              shelf.archiveInfo.archiveType ===
                              ArchiveTypeEnum.NoFlow
                                ? faFolders
                                : shelf.isSourceVersion
                                  ? faSourceShelf
                                  : faSharedShelf
                            }
                            size={20}
                          />
                        </span>
                        {shelf.archiveInfo.archiveName}
                        {isPrivate && (
                          <i>
                            <Icon
                              icon={faLock}
                              size={12}
                              color={theme.status[accessStatus || "default"]}
                              className="translate-y-[-1px]"
                            />
                          </i>
                        )}
                      </h4>
                    </td>
                    <td className="py-2 min-w-[3.75rem]">
                      <TippyTooltip
                        content={getEntitySource(shelf.archiveInfo)}
                      >
                        <span>
                          <Icon
                            icon={FlowDict[shelf?.archiveInfo.archiveType!]}
                            size={20}
                          />
                        </span>
                      </TippyTooltip>
                    </td>
                    <td className="py-2 min-w-[3.75rem]">
                      <span>{shelf.mediaCount || 0}</span>
                    </td>
                    <td className="py-2 pr-6">
                      <div className="w-6 h-6">
                        <Avatar
                          src={
                            getAvatarPath(slug, shelf.archiveInfo.createdBy!, {
                              domain: true,
                            }) || ""
                          }
                          size={24}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <h4 className="uppercase font-medium text-fg-light">
            Smart Collections
          </h4>
          <ul className="mt-2">
            {COLLECTIONS.map((collection) => (
              <li
                key={collection.label}
                className="flex items-center gap-2 hover:bg-gray-100 cursor-pointer py-2 mb-1"
                // onClick={() =>
                //   dispatch({
                //     type: "SET_COLLECTION",
                //     payload: collection.value,
                //   })
                // }
              >
                <span className="h-10 w-10 bg-gray-200 rounded-md" />
                <div>
                  <h6 className="text-fg-dark font-medium text-sm">
                    {collection.label}
                  </h6>
                  <p className="text-xs text-fg-light font-medium">
                    {collection.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Fragment>
  );
};

export default ArchiveDiscovery;

const SHELVE_TYPE = [
  {
    id: "Hub Shelf",
    value: "Hub",
  },
  {
    id: "All Shelves",
    value: "All",
  },
];
