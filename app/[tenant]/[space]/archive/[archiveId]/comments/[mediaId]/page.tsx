"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEdit,
  faEllipsis,
  faReply,
  faThumbTack,
  faTimes,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import {
  ContentFragment,
  ContentsQuery,
  MediaDataType,
  MessageOrderType,
  UserProfile,
} from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React, { SetStateAction, useRef, useState } from "react";
import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useHover from "hooks/interface/useHover";
import { faThumbTack as faThumbTackSolid } from "@fortawesome/pro-solid-svg-icons";
import EmojiKeyboard from "@atomic/molecules/Post/partials/Emoji";
import Menu from "@atomic/atoms/Menu/Menu.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import {
  DEFAULT_SELECTED,
  TSelectedMessage,
} from "@atomic/molecules/Post/Post.component";
import StarRating from "@atomic/atoms/starRating/StarRating.component";
import { useUser } from "context/Auth.context";
import useSpaceMessage, { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import usePostMessage from "@atomic/organism/Threads/hooks/usePost";
import {
  PostSkeleton,
  Streams,
} from "@atomic/organism/Threads/Space/SpaceThread.component";
import { TModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import { EmojiClickData } from "emoji-picker-react";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { useMutation, useQuery } from "@apollo/client";
import { ADD_MEDIA_RATING, GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import notification from "@atomic/atoms/Notification.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import Viewer, { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import useDelete from "@atomic/organism/Threads/hooks/useDelete";
import usePagination from "@atomic/organism/Threads/hooks/usePagination";
import useCopyMessage from "@atomic/organism/Threads/hooks/useCopyMessage";
import useReaction from "@atomic/organism/Threads/hooks/useReaction";
import useReplies from "@atomic/organism/Threads/hooks/useReplies";
import usePinMessage from "@atomic/organism/Threads/hooks/usePin";
import Comments, {
  CommentsProps,
} from "@atomic/templates/comments/Comments.component";

const dummyContent =
  '{"type":"doc","content":[{"type":"paragraph","attrs":{"textAlign":"left"},"content":[{"type":"text","text":"hello their"}]},{"type":"paragraph","attrs":{"textAlign":"left"}}]}';

const MediaComments = ({ params, searchParams }: PageProps) => {
  const { tenant, space, archiveId, mediaId } = params;
  const router = useRouter();
  const { toSpace } = useNavigation();
  const user = useUser();
  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);
  // Storing all the currently rendered messages
  const postsRef = useRef<{ [key: string]: HTMLDivElement }>({});

  // Id of the last message of previously fetched list
  const prevPosition = useRef("");

  const [updateMediaRation] = useMutation(ADD_MEDIA_RATING);

  const handleChangeUserRating = async (newRating: number) => {
    try {
      await updateMediaRation({
        variables: { input: { mediaId, rating: newRating } },
        update: (cache, ratingData) => {
          cache.updateQuery(
            { query: GET_A_MEDIA_DATA, variables: { mediaId } },
            (data) => {
              if (!data?.getAMediaData) return data;
              const rating = ratingData.data?.addMediaRating;
              return {
                getAMediaData: {
                  ...data.getAMediaData,
                  myRating: rating?.myRating,
                  averageRatings: rating?.averageRatings,
                  totalRatings: rating?.totalRatings,
                  ratingsCount: rating?.ratingsCount,
                },
              };
            },
          );
        },
      });
      notification("success", "Update Media rating successfully");
    } catch (error) {
      notification("error", "Failed to update Media rating");
    }
  };

  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    setSelected(DEFAULT_SELECTED);
  };

  const variables: TSpaceMessageQuery = React.useMemo(
    () => ({
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space,
      mediaId,
      blogId: "",
    }),
    [],
  );
  const {
    data: mediaData,
    loading: mediaLoading,
    icon,
  } = useGetAMediaData(mediaId);

  // const { data, loading, fetchMore, subscribeToMore } = useSpaceMessage(
  //   variables,
  //   true,
  //   () => {
  //     /**
  //      * When we fetch message list by messagePointer, while fetching prevPage by prevToken then problem occurs
  //      * It keeps fetching until to the last position of the list
  //      * We want to restrict that, It should fetch one page at a time unless we reach the last position
  //      */
  //     if (prevPosition.current) {
  //       postsRef.current[prevPosition.current]?.scrollIntoView({
  //         behavior: "instant",
  //         block: "end",
  //       });
  //     }
  //   },
  // );
  // const { topRef, bottomRef } = usePagination(
  //   data,
  //   loading,
  //   fetchMore,
  //   prevPosition,
  // );

  // const posts = data?.listMessagesForSpace?.items || [];

  // handle post reply
  const handleReply = (post: TSelectedMessage) => {
    setSelected(post);
    editorRef.current?.setPlaceholder(
      `Reply ${post.parent?.senderInfo?.displayName}`,
    );
    editorRef.current?.focus();
  };
  const modal = useModal();
  const onCopyMessage = useCopyMessage(editorRef);
  const onDeleteMessage = useDelete();
  const onReactMessage = useReaction();
  const onViewReplies = useReplies();
  const onPinMessage = usePinMessage();
  const handlePost = usePostMessage(
    handleReset,
    { selected, mediaId },
    variables,
  );

  const commentsProps: CommentsProps = React.useMemo(() => {
    return {
      // streamsProps: {
      //   streams: [],
      //   selected: selected,
      //   posts: postsRef.current,
      //   onModal: modal.onShow,
      //   onReply: handleReply,
      //   onViewReply: () => {}, //
      //   // onSubscribe={onSubscribe}//
      //   onDelete: onDeleteMessage,
      //   onCopyText: onCopyMessage,
      //   onReact: onReactMessage,
      //   onPin: onPinMessage,
      //   onShowOptions: (message) => {
      //     setSelected({ parent: message, sibling: null });
      //     //  setShowDrawer(true);
      //   },
      //   onEdit: (message) => {
      //     editorRef.current?.edit(message);
      //     setSelected({ parent: message, sibling: null });
      //   },
      //   variables,
      // },
      editorProps: {
        editorRef,
      },
      headerProps: {
        backString: `${toSpace({ page: "archive" })}/${archiveId}`,
      },
      mediaInfoProps: {
        icon: icon,
        loading: mediaLoading,
        name: mediaData?.getAMediaData?.title || "No title",
      },
      userRatingProps: {
        mediaId: mediaId,
        loading: mediaLoading,
        useRating: mediaData?.getAMediaData?.myRating || 0,
        userName: user.name,
        updateRating: handleChangeUserRating,
      },
      dataFetchingProps: { variables },
    };
  }, [mediaData?.getAMediaData]);

  return (
    <div>
      <Comments {...commentsProps} />
      {/* <Viewer {...modal} />
      <Actionbar title="Comments">
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(`${toSpace({ page: "archive" })}/${archiveId}`)
          }
        />
      </Actionbar>

      <Header media={mediaData?.getAMediaData || ({} as ContentFragment)} />
      <MediaRating
        mediaId={mediaId}
        useRating={mediaData?.getAMediaData?.myRating || 0}
        userName={user.name}
        loading={mediaLoading}
      />
      <div className={styles.messagePanelContainer}>
        <div className={styles.messagePanelContainer__messagesContainer}>
          {loading && data?.listMessagesForSpace.prevToken && <PostSkeleton />}
          <div id="bottom" ref={bottomRef} />
          <Streams
            streams={posts}
            selected={selected}
            posts={postsRef.current}
            onModal={modal.onShow}
            onReply={handleReply}
            onViewReply={() => {}} //
            // onSubscribe={onSubscribe}//
            onDelete={onDeleteMessage}
            onCopyText={onCopyMessage}
            onReact={onReactMessage}
            onPin={onPinMessage}
            onShowOptions={(message) => {
              setSelected({ parent: message, sibling: null });
              //  setShowDrawer(true);
            }}
            onEdit={(message) => {
              editorRef.current?.edit(message);
              setSelected({ parent: message, sibling: null });
            }}
          />
          <div id="top" ref={topRef} />
          {loading && data?.listMessagesForSpace.nextToken && <PostSkeleton />}
        </div>
        <div className={styles.messagePanelContainer__editor}>
          <MessageForm ref={editorRef} onClick={handlePost} />
        </div>
      </div> */}
    </div>
  );
};

// const SingleMessage = () => {
//   const [ref, hover] = useHover();
//   return (
//     <div className={styles.singleMessageContainer} ref={ref}>
//       <div className={styles.singleMessageContainer__messageHeader}>
//         <div className="flex ai-center gap-20">
//           <Avatar size="3rem" src={""} />
//           <p className={styles.singleMessageContainer__username}>
//             Gabriel Braun
//           </p>
//         </div>
//         <p className={styles.singleMessageContainer__timestamp}>
//           {" "}
//           {hover ? <MessageAction /> : "30 day ago"}
//         </p>
//       </div>
//       <p className={styles.singleMessageContainer__message}>
//         Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere,
//         lectus vel elementum suscipit, justo eros commodo lectus, in consectetur
//         enim mi vel neque.
//       </p>
//     </div>
//   );
// };

// const MessageAction = () => {
//   const isPinned = false;
//   const onReact = () => {};
//   const _id = "";
//   const userId = "";
//   const senderProfile = {} as UserProfile;
//   return (
//     <div id="post" className={styles.singleMessageContainer__action}>
//       <IconButton
//         icon={isPinned ? faThumbTackSolid : faThumbTack}
//         size={25}
//         iconSize={15}
//         style={isPinned ? { visibility: "visible", opacity: 1 } : {}}
//         // onClick={() => onPinMessage(message)}
//       />
//       <EmojiKeyboard id={_id!} onReact={onReact} />
//       <IconButton
//         icon={faReply}
//         size={25}
//         iconSize={15}
//         // onClick={onReply}
//       />
//       {senderProfile?._id === userId && (
//         <Menu
//           items={[
//             ...(senderProfile?._id === userId
//               ? [
//                   {
//                     title: "Edit",
//                     icon: faEdit,
//                     // handler: () => onEdit(message),
//                   },
//                   {
//                     title: "Delete",
//                     icon: faTrash,
//                     // handler: () => onDelete(_id!),
//                   },
//                 ]
//               : []),
//           ]}
//         >
//           <IconButton icon={faEllipsis} size={25} iconSize={15} />
//         </Menu>
//       )}
//     </div>
//   );
// };

// type UserRatingProps = {
//   userName?: string;
//   useRating?: number;
//   mediaId?: string;
//   loading?: boolean;
// };

// const MediaRating = ({
//   userName = "Gabriel Braun",
//   useRating = 0,
//   mediaId = "",
//   loading = false,
// }: UserRatingProps) => {
//   const [rating, setRating] = React.useState(0);
//   const [updateMediaRation] = useMutation(ADD_MEDIA_RATING);

//   const handleChangeUserRating = async (newRating: number) => {
//     const prevRating = rating;
//     setRating(newRating);
//     try {
//       await updateMediaRation({
//         variables: { input: { mediaId, rating: newRating } },
//         update: (cache, ratingData) => {
//           cache.updateQuery(
//             { query: GET_A_MEDIA_DATA, variables: { mediaId } },
//             (data) => {
//               if (!data?.getAMediaData) return data;
//               const rating = ratingData.data?.addMediaRating;
//               return {
//                 getAMediaData: {
//                   ...data.getAMediaData,
//                   myRating: rating?.myRating,
//                   averageRatings: rating?.averageRatings,
//                   totalRatings: rating?.totalRatings,
//                   ratingsCount: rating?.ratingsCount,
//                 },
//               };
//             },
//           );
//         },
//       });
//       notification("success", "Update Media rating successfully");
//     } catch (error) {
//       notification("error", "Failed to update Media rating");
//       setRating(prevRating);
//     }
//   };
//   React.useEffect(() => {
//     setRating(useRating);
//   }, [useRating]);

//   if (loading) {
//     return (
//       <div className={styles.userRatingContainer}>
//         <Skeleton height={"2rem"} width={"20rem"} />
//       </div>
//     );
//   }

//   return (
//     <div className={styles.userRatingContainer}>
//       <p className={styles.userRatingContainer__ratingBy}>Rating By : </p>
//       <p className={styles.userRatingContainer__username}>{userName} </p>
//       <StarRating rating={rating} setRating={handleChangeUserRating} />
//     </div>
//   );
// };

// const Header = ({
//   media,
//   loading,
// }: {
//   media: ContentFragment;
//   loading?: boolean;
// }) => {
//   if (loading) {
//     return <HeaderSkeleton />;
//   }

//   const mediaInfo = getImage(media);
//   return (
//     <div className={styles.messagePanelHeader}>
//       <Icon size={34}>{mediaInfo?.icon}</Icon>
//       <h6 className={styles.messagePanelHeader__title}>
//         {media?.name || "Media Title"}
//       </h6>
//     </div>
//   );
// };

// const HeaderSkeleton = () => {
//   return (
//     <div className={styles.messagePanelHeader}>
//       <Skeleton width={34} height={34} />
//       <Skeleton style={{ marginLeft: 10 }} height={"2rem"} width={"20rem"} />
//     </div>
//   );
// };

export default MediaComments;
