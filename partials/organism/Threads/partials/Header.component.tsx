import React, { Fragment, useMemo, useState } from "react";
import styles from "./Header.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import {
  faEllipsisV,
  faDoorOpen,
  faArrowLeft,
  faUser,
  faCommentSlash,
  faBarsStaggered,
  faHexagonXmark,
  faCameraWeb,
  faStar,
} from "@fortawesome/pro-regular-svg-icons";
import { useSpace } from "context/Space.context";
import { SPACE_ICON } from "data/spaces";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { useRoom } from "context/Room.context";
import { useParams, usePathname, useSearchParams } from "next/navigation";
import { MessageParams } from "../types";
import { SearchParams } from "../types/enums";
import { useRouter } from "next/navigation";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Suggestion from "@atomic/organism/Suggestion/Suggestion.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useDebounce from "hooks/useDebounce";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import { SEARCH_MESSAGE } from "@graphql/thread.graphql";
import {
  ChatFragment,
  FileBundleSortEnum,
  SearchMessageQuery,
  SpaceAccessEnum,
} from "@type/graphql";
import { JSONContent, generateHTML } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import { format, isToday } from "date-fns";
import { useIsMounted } from "hooks/interface/useIsMounted";
import { GET_ALL_SPACES } from "@graphql/space.graphql";
import notification from "library/notification";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import {
  GET_SPACE_MUTE_STATUS,
  LEAVE_A_SPACE,
  MUTE_A_SPACE,
} from "@graphql/mute.graphql";
import { useMuteStatus } from "context/Mute.context";
// import { faStar as faStarSolid } from "@fortawesome/pro-solid-svg-icons";
import { faStar as faStarRegular } from "@fortawesome/pro-regular-svg-icons";
import {
  GET_FAVOURITE_STATUS,
  TOGGLE_FAVOURITE,
} from "@graphql/component/Favourite.graphql";
import { ca } from "date-fns/locale";
import { GetFavouriteStatusQueryVariables } from "../../../../types/server/graphql";
import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";
import { useUser } from "context/Auth.context";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useToCreateOneToOneMeetup } from "hooks/api/meetup/useToCreateNewMeetup";
import { CreateMeetupParticipantInput } from "@av-meetup-core/types";
import { faLock } from "@fortawesome/pro-solid-svg-icons";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import { theme } from "configs/themes";

type TList = SearchMessageQuery["listMessagesForSpace"]["items"][number];
interface ThreadHeaderProps {
  users?: ChatFragment["userList"];
  memberName: string;
  isSearchEnabled?: boolean;
}

const ThreadHeader = (props: ThreadHeaderProps) => {
  const { users, memberName, isSearchEnabled = true } = props;
  // console.log({ users, memberName });

  const router = useRouter();
  const { profile, space: spaceSlug } = useParams<Params & MessageParams>();
  const { id: userId } = useUser();
  const pathName = usePathname();
  const { isHome, space, id: spaceId } = useSpace();
  const { name, roomSlug, isRoom, hubSettingInfo, accessStatus } = useRoom();
  console.log({ hubSettingInfo, accessStatus });
  const [searchTerm, setSearchTerm] = useState("");
  const [showSuggestionBox, setShowSuggestionBox] = useState(false);
  const debounceValue = useDebounce(searchTerm, 300);
  const [searchMessage, { data, loading }] = useLazyQuery(SEARCH_MESSAGE);
  const { handleCreateOneToOneMeetup, crateMeetupLoading } =
    useToCreateOneToOneMeetup();

  const suggestions = useMemo(() => {
    return (
      data?.listMessagesForSpace?.items.filter((list) => list?.content) || []
    );
  }, [data?.listMessagesForSpace?.items]);
  const isMount = useIsMounted();

  const { data: spaceMuteStatus } = useQuery(GET_SPACE_MUTE_STATUS, {
    variables: { input: { spaceId, roomId: roomSlug } },
    skip: isHome,
  });
  const favouriteVariable: GetFavouriteStatusQueryVariables = {
    input: {
      spaceId: spaceId,
      roomId: roomSlug || undefined,
    },
  };
  const { data: favouriteStatus } = useQuery(GET_FAVOURITE_STATUS, {
    variables: favouriteVariable,
  });
  const [muteSpace] = useMutation(MUTE_A_SPACE);
  const [leaveSpace] = useMutation(LEAVE_A_SPACE);
  const [toggleFavourite] = useMutation(TOGGLE_FAVOURITE, {
    refetchQueries: [GET_FAVOURITE_STATUS],
  });
  const navigation = useNavigation();
  const tenant = useTenant();
  const { updateMuteStatus } = useMuteStatus();

  const isMobile = useMediaQuery("md");

  const handleMuteSpace = React.useCallback(
    async (spaceId: string, roomId: string) => {
      const platform = roomId ? "Room" : "Space";
      try {
        await muteSpace({
          variables: { input: { spaceId, roomId } },
          // onCompleted(data, clientOptions) {
          //   if (data?.muteASpace === undefined) return;
          //   if (isRoom) {
          //     updateMuteStatus("mutedRoomList", roomId, data?.muteASpace);
          //   } else {
          //     updateMuteStatus("mutedSpaceList", spaceId, data?.muteASpace);
          //   }
          // },
          update: (cache, result) => {
            if (result.data?.muteASpace === undefined) return;

            cache.writeQuery({
              query: GET_SPACE_MUTE_STATUS,
              variables: { input: { spaceId, roomId } },
              data: {
                getSpaceMuteStatus: result.data?.muteASpace,
              },
            });

            if (isRoom) {
              updateMuteStatus(
                "mutedRoomList",
                roomId,
                result.data?.muteASpace,
              );
            } else {
              updateMuteStatus(
                "mutedSpaceList",
                spaceId,
                result.data?.muteASpace,
              );
            }
          },
        });
        notification(
          "success",
          `${platform} ${!spaceMuteStatus?.getSpaceMuteStatus ? "muted" : "unmuted"} successfully`,
        );
      } catch (error) {
        console.log(error);
        notification(
          "error",
          `${platform} ${!spaceMuteStatus?.getSpaceMuteStatus ? "muted" : "unmuted"} failed`,
        );
      }
    },
    [muteSpace, spaceMuteStatus?.getSpaceMuteStatus, updateMuteStatus, isRoom],
  );

  const handleLeaveSpace = React.useCallback(
    async (spaceId: string, roomId: string) => {
      const platform = roomId ? "Room" : "Space";
      try {
        await leaveSpace({
          variables: { input: { spaceId, roomId } },
          update: (cache, result) => {
            if (result.data?.leaveASpace === undefined) return;

            if (spaceId && !roomId) {
              cache.updateQuery(
                {
                  query: GET_ALL_SPACES,
                  variables: { input: { page: 1, limit: 8 } },
                },
                (prevCache) => {
                  if (!prevCache) return;
                  return {
                    getAllSpaces: {
                      ...prevCache.getAllSpaces,
                      total: prevCache.getAllSpaces.total - 1,
                      spaces: prevCache.getAllSpaces.spaces.filter((item) => {
                        return item.slug !== spaceId;
                      }),
                    },
                  };
                },
              );
            }
            if (spaceId && roomId) {
              cache.updateQuery(
                {
                  query: GET_ALL_ROOMS,
                  variables: {
                    input: {
                      spaceId,
                      filter: { searchTerm: "" },
                      sortBy: FileBundleSortEnum.Ascending,
                    },
                  },
                },
                (prevCache) => {
                  if (!prevCache) return;
                  return {
                    getAllSpaceRooms: prevCache.getAllSpaceRooms?.filter(
                      (room) => room?.slug !== roomId,
                    ),
                  };
                },
              );
            }
          },
        });
        const spaceHub = navigation.toTenant(routes.hub);
        const roomHub = navigation.toSpace({ page: routes.library.rooms });
        router.push(roomId ? roomHub : spaceHub);
        notification("success", `${platform} left successfully`);
      } catch (error: any) {
        console.log(error);
        notification("error", `${platform} left failed`);
      }
    },
    [leaveSpace, navigation, router],
  );
  const handleSearchMessage = React.useCallback(
    async (searchText: string) => {
      try {
        await searchMessage({
          variables: {
            searchTerm: searchText,
            space: space.slug,
            room: roomSlug,
          },
        });
      } catch (error) {
        console.log(error);
      }
    },
    [roomSlug, searchMessage, space.slug],
  );

  React.useEffect(() => {
    if (isMount) {
      handleSearchMessage(debounceValue);
    }
  }, [debounceValue, handleSearchMessage, isMount]);

  const { headline, icon, isPrivate, iconColor, onGoBack } = useMemo(() => {
    // Direct Message
    if (profile && memberName) {
      return {
        headline: memberName,
        icon: faUser,
        iconColor: "transparent",
        isPrivate: false,
        onGoBack: () =>
          router.push(
            navigation.toSpace(
              {
                page: routes.library.participants,
              },
              isRoom,
            ),
          ),
      };
    }
    // Room
    else if (isRoom) {
      return {
        headline: name,
        icon: faDoorOpen,
        iconColor: theme.status[accessStatus || "default"],
        isPrivate:
          hubSettingInfo?.settings.spaceAccess === SpaceAccessEnum.Private,
        onGoBack: () =>
          router.push(
            navigation.toSpace(
              {
                page: routes.library.rooms,
              },
              false,
            ),
          ),
      };
    }
    // Space
    else if (!isHome && !isRoom) {
      return {
        headline: space.name,
        isPrivate:
          space.hubSettingInfo?.settings.spaceAccess ===
          SpaceAccessEnum.Private,
        icon: SPACE_ICON[space.spaceType.toLocaleUpperCase()],
        iconColor: theme.status[space.accessStatus || "default"],
        onGoBack: null,
      };
    }
    // Space Hub
    else if (isHome) {
      return {
        icon: faBtHub,
        isPrivate: false,
        headline: "Space Hub",
        onGoBack: null,
      };
    }
    // Loading Screen
    else {
      return { headline: "", icon: null, onGoBack: null };
    }
  }, [isHome, isRoom, memberName, name, navigation, profile, router, space]);

  const closeSuggestion = () => {
    setShowSuggestionBox(false);
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    closeSuggestion(); // Set isInputFocused to true when input is focused
  };

  // message List
  const list = React.useCallback((value: TList) => {
    const { content, senderInfo, createdAt } = value;

    const userName = `${senderInfo?.firstName}${senderInfo?.lastName}`
      ? `${senderInfo?.firstName} ${senderInfo?.lastName}`
      : senderInfo?.displayName;
    if (!content) {
      return "";
    }
    let timestamp = "";
    if (createdAt) {
      // Convert the timestamp to a Date object
      const date = new Date(createdAt);

      if (isToday(date)) {
        // Format the date to "h:mm a" (e.g., "9:32 AM")
        timestamp = format(date, "h:mm a");
      } else {
        // Format the date to "MMM dd" (e.g., "Jul 20")
        timestamp = format(date, "MMM dd");
      }
    }
    let html = "";

    try {
      const perseContent: JSONContent = JSON.parse(content);
      html = generateHTML(perseContent, [
        StarterKit,
        TextAlign,
        Link,
        Image,
        Mention.configure({
          HTMLAttributes: {
            class: "mention",
          },
        }),
      ]);
    } catch (error) {
      html = content;
    }

    return (
      <div className={styles.userInfo}>
        <div className="flex ai-center">
          <Avatar src={senderInfo?.image || ""} className="mr-10" size={28} />
          <div className="flex direction-col gap-5">
            <p
              className={`${styles.userInfo__description} truncate line-clamp-one`}
              dangerouslySetInnerHTML={{ __html: html }}
            />
            <p className={styles.userInfo__timestamp}>{userName || ""}</p>
          </div>
        </div>
        <p className={styles.userInfo__timestamp}>{timestamp}</p>
      </div>
    );
  }, []);

  const onSuggestionClick = (suggestion: TList) => {
    router.push(
      `${pathName}?${SearchParams.MESSAGE_POINTER}=${suggestion?._id}`,
    );
    closeSuggestion(); // Close suggestion box when suggestion is clicked
  };

  const isFavourite = favouriteStatus?.checkIfItemAddedToFavoriteList;
  // console.log(isFavourite);
  const menus: TMenu[] = React.useMemo(() => {
    return [
      {
        title: `${spaceMuteStatus?.getSpaceMuteStatus ? "Unmute" : "Mute"} ${roomSlug ? "Room" : "Space"}`,
        icon: faCommentSlash,
        handler: () => handleMuteSpace(spaceId, roomSlug),
        isSelected: spaceMuteStatus?.getSpaceMuteStatus,
      },
      {
        title: "Favorite",
        icon: faStar,
        handler: () =>
          toggleFavourite({
            variables: {
              input: {
                spaceId,
                limit: 8,
                page: 1,
                roomId: roomSlug,
                doAdd: !isFavourite,
              },
            },
            // update(cache) {
            //   // cache.modify({
            //   //   fields: {
            //   //     checkIfItemAddedToFavoriteList: () => !isFavourite,
            //   //   },
            //   // });
            //   cache.writeQuery({
            //     query: GET_FAVOURITE_STATUS,
            //     variables: favouriteVariable,
            //     data: {
            //       checkIfItemAddedToFavoriteList: true,
            //     },
            //   });
            // },
          }),
        isSelected: isFavourite,
      },
      {
        title: `${roomSlug ? "Room" : "Space"} Timeline`,
        icon: faBarsStaggered,
      },
      {
        title: `Leave ${roomSlug ? "Room" : "Space"}`,
        icon: faHexagonXmark,
        handler: () => handleLeaveSpace(spaceId, roomSlug),
      },
    ];
  }, [
    spaceMuteStatus?.getSpaceMuteStatus,
    roomSlug,
    isFavourite,
    handleMuteSpace,
    spaceId,
    toggleFavourite,
    handleLeaveSpace,
  ]);

  const createOneToOneMeetup = (
    users: ChatFragment["userList"],
    memberName: string,
  ) => {
    if (!users || !users?.length)
      return notification("error", "Participant not found!!!");
    const filterUser = users?.filter((user) => user?._id !== userId);
    if (!filterUser?.length)
      return notification("error", "Participant not found!!!");
    console.log("Call filterUser", filterUser);
    // We can emit the socket event here
    handleCreateOneToOneMeetup(
      { displayName: memberName },
      filterUser?.map((user) => ({
        id: user?._id || "",
        email: user?.email || "",
      })),
    );
  };

  console.log(iconColor);
  return (
    <>
      <header className={styles.header}>
        <div className={styles.header__leftSide}>
          <h3 className={styles.header__headline}>
            {onGoBack && (
              <IconButton
                icon={faArrowLeft}
                variant="fade"
                onClick={onGoBack}
                className="mr-20"
              />
            )}
            {users ? (
              <span className="flex ai-center mr-10">
                <AvatarGrid participants={users} size={45} />
                {users.length > 4 && (
                  <i className={styles.participantCount}>+{users.length - 4}</i>
                )}
              </span>
            ) : (
              <Icon icon={icon} size={20} color="var(--primary)" />
            )}
            {headline || <Skeleton width={300} />}
            {isPrivate && (
              <Icon
                icon={faLock}
                size={12}
                className="ml-10"
                color={iconColor}
              />
            )}
          </h3>

          {isSearchEnabled && (
            <Searchbox
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onReset={() => {
                setSearchTerm("");
                setShowSuggestionBox(false);
                router.push(pathName);
              }}
              searchContainerClassName={`${styles.searchInput}`}
              onFocus={handleInputFocus}
              // onBlur={handleInputBlur}
            />
          )}
        </div>

        {profile &&
          profile !== userId &&
          (crateMeetupLoading ? (
            <Spinner size={32} variant="primary" className="mr-10" />
          ) : (
            <IconButton
              onClick={() => createOneToOneMeetup(users, memberName)}
              icon={faCameraWeb}
              size={32}
              className="mr-10"
              variant="outline"
            />
          ))}
        {!isHome && (
          <div className="flex ai-center gap-10">
            {spaceMuteStatus?.getSpaceMuteStatus && (
              <Icon icon={faCommentSlash} size={20} />
            )}
            {favouriteStatus?.checkIfItemAddedToFavoriteList && (
              <Icon icon={faStar} size={20} />
            )}
            <Menu placement="bottom-end" items={menus}>
              <IconButton
                size={32}
                icon={faEllipsisV}
                className="pointer"
                variant="outline"
              />
            </Menu>
          </div>
        )}
      </header>

      <div className={styles.searchContainer}>
        <Suggestion
          suggestions={suggestions}
          onSuggestionClick={onSuggestionClick}
          loading={loading}
          isShowSuggestions={showSuggestionBox}
          style={{ top: 0 }}
        >
          {/* @ts-ignore */}
          {list}
        </Suggestion>
      </div>
    </>
  );
};

export default ThreadHeader;

// type SearchMessageProps = {
//   muteStatus?: boolean;
// };

// const SearchMessage = ({ muteStatus }: SearchMessageProps) => {
//   const isMount = useIsMounted();
//   const { isHome, space, id: spaceId } = useSpace();
//   const { name, roomSlug, isRoom, exitRoom } = useRoom();
//   const router = useRouter();
//   const pathName = usePathname();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [showSuggestionBox, setShowSuggestionBox] = useState(false);
//   const debounceValue = useDebounce(searchTerm, 300);
//   const [searchMessage, { data, loading }] = useLazyQuery(SEARCH_MESSAGE);
//   const suggestions = useMemo(() => {
//     return (
//       data?.listMessagesForSpace?.items.filter((list) => list?.content) || []
//     );
//   }, [data?.listMessagesForSpace?.items]);

//   const handleSearchMessage = React.useCallback(
//     async (searchText: string) => {
//       try {
//         await searchMessage({
//           variables: {
//             searchTerm: searchText,
//             space: space.slug,
//             room: roomSlug,
//           },
//         });
//       } catch (error) {
//         console.log(error);
//       }
//     },
//     [searchMessage],
//   );

//   const closeSuggestion = () => {
//     setShowSuggestionBox(false);
//   };

//   const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
//     setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
//   };
//   const handleInputBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
//     closeSuggestion(); // Set isInputFocused to true when input is focused
//   };

//   const onSuggestionClick = (suggestion: TList) => {
//     router.push(
//       `${pathName}?${SearchParams.MESSAGE_POINTER}=${suggestion?._id}`,
//     );
//     closeSuggestion(); // Close suggestion box when suggestion is clicked
//   };

//   // message List
//   const list = React.useCallback((value: TList) => {
//     const { content, senderInfo, createdAt } = value;

//     const userName = `${senderInfo?.firstName}${senderInfo?.lastName}`
//       ? `${senderInfo?.firstName} ${senderInfo?.lastName}`
//       : senderInfo?.displayName;
//     if (!content) {
//       return "";
//     }
//     let timestamp = "";
//     if (createdAt) {
//       // Convert the timestamp to a Date object
//       const date = new Date(createdAt);

//       if (isToday(date)) {
//         // Format the date to "h:mm a" (e.g., "9:32 AM")
//         timestamp = format(date, "h:mm a");
//       } else {
//         // Format the date to "MMM dd" (e.g., "Jul 20")
//         timestamp = format(date, "MMM dd");
//       }
//     }
//     let html = "";

//     try {
//       const perseContent: JSONContent = JSON.parse(content);
//       html = generateHTML(perseContent, [
//         StarterKit,
//         TextAlign,
//         Link,
//         Image,
//         Mention.configure({
//           HTMLAttributes: {
//             class: "mention",
//           },
//         }),
//       ]);
//     } catch (error) {
//       html = content;
//     }

//     return (
//       <div className={styles.userInfo}>
//         <div className="flex ai-center">
//           <Avatar src={senderInfo?.image || ""} className="mr-10" size={28} />
//           <div className="flex direction-col gap-5">
//             <p
//               className={`${styles.userInfo__description} truncate line-clamp-one`}
//               dangerouslySetInnerHTML={{ __html: html }}
//             />
//             <p className={styles.userInfo__timestamp}>{userName || ""}</p>
//           </div>
//         </div>
//         <p className={styles.userInfo__timestamp}>{timestamp}</p>
//       </div>
//     );
//   }, []);

//   React.useEffect(() => {
//     if (isMount) {
//       handleSearchMessage(debounceValue);
//     }
//   }, [debounceValue]);

//   return (
//     <>
//       <Searchbox
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         onReset={() => {
//           setSearchTerm("");
//           setShowSuggestionBox(false);
//           router.push(pathName);
//         }}
//         searchContainerClassName={`${styles.searchInput} ${muteStatus ? styles[`searchInput--isSpaceMute`] : ""}`}
//         onFocus={handleInputFocus}
//         // onBlur={handleInputBlur}
//       />

//       <div className={styles.searchContainer}>
//         <Suggestion
//           suggestions={suggestions}
//           onSuggestionClick={onSuggestionClick}
//           loading={loading}
//           isShowSuggestions={showSuggestionBox}
//           style={{ top: 0 }}
//         >
//           {/* @ts-ignore */}
//           {list}
//         </Suggestion>
//       </div>
//     </>
//   );
// };
