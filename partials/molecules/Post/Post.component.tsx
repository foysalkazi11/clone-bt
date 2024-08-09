import { format } from "date-fns";
import React from "react";
import styles from "./Post.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faThumbTack,
  faReply,
  faEdit,
  faTrash,
  faEllipsis,
} from "@fortawesome/pro-regular-svg-icons";
import { faThumbTack as faThumbTackSolid } from "@fortawesome/pro-solid-svg-icons";
import useEditorContent from "hooks/utils/useEditorContent";
import { useSpace } from "context/Space.context";
import Images from "./partials/Image";
import LinkPreview from "./partials/Link";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import Files, { TFile } from "./partials/File";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import routes from "routes";
import EmojiKeyboard, { Emojis } from "./partials/Emoji";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { useUser } from "context/Auth.context";
import { EmojiClickData } from "emoji-picker-react";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import { usePanel } from "context/Panel.context";
import { useParams } from "next/navigation";
import { MessageParams } from "@atomic/organism/Threads/types";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import TippyTooltip from "library/tippy";
import { formatDateDetails } from "utils/date/formateDate";

export type TSelectedMessage = {
  parent: Message | null;
  sibling: Message | null;
};

export const DEFAULT_SELECTED: TSelectedMessage = {
  /** Main message / Parent message */
  parent: null,
  /** Reply message */
  sibling: null,
};

interface PostProps extends Message {
  /** If the post is a reply */
  isReply?: boolean;
  parentMessage?: Message;
  /** To track the last post */
  postRef?: any;
  /** To show action menu */
  hasActions?: boolean;
  /** Handler for opening file or image in modal */
  onModal?: EModal;
  /** Handler for replying to a post */
  onReply?: () => void;
  /** Handler for displaying menu on mobile version */
  onShowOptions?: (message: Message) => void;
  /** Handler to pin message */
  onPinMessage?: (message: Message) => void;
  /** Handler to edit message */
  onEdit?: (message: Message) => void;
  /** Handler to delete message */
  onDelete?: (id: string, space: string) => void;
  /** Handler to react to message */
  onReact?: (id: string, emoji: Partial<EmojiClickData>) => void;
}

const Post = (props: PostProps) => {
  const {
    isReply,
    parentMessage,
    postRef,
    hasActions = true,
    onModal = () => {},
    onReply,
    onShowOptions,
    onPinMessage = () => {},
    onEdit = () => {},
    onDelete = () => {},
    onReact = () => {},
    ...message
  } = props;

  const {
    _id,
    senderProfile,
    siblingMessage,
    files,
    spaceInfo,
    createdAt,
    content,
    isPinned,
    link,
    emojis,
    blogs,
  } = message;
  console.log(createdAt);

  const { profile } = useParams<MessageParams>();

  const { isHome } = useSpace();
  const { id: userId } = useUser();

  const { navigate } = usePanel();
  const navigation = useNavigation();

  const output = useEditorContent(content!);

  let touchTimer: any;
  const onTouchStart = () => {
    touchTimer = setTimeout(() => {
      onShowOptions!(message);
      touchTimer = null;
    }, 1000);
  };
  const onTouchEnd = () => {
    clearTimeout(touchTimer);
  };

  const participantURL = navigation.toSpace({
    page: routes.library.participants,
    extension: [senderProfile?._id!],
  });

  const data = (blogs && blogs?.length > 0 && blogs[0]) || null;
  // const blog: typeof link = {
  //   title: data?.title,
  //   description: data?.description,
  //   image: (data?.images && data?.images[0]) || `/placeholder/blog.png`,
  //   link: navigation.toSpace({
  //     space: spaceInfo?.slug,
  //     spaceType: spaceInfo?.spaceType,
  //     page: routes.library.blogs,
  //     extension: [data?.slug!],
  //   }),
  //   platform: {
  //     name: data?.author?.displayName,
  //     favicon: data?.author?.image,
  //   },
  // };
  return (
    <article
      ref={postRef}
      className={styles.post}
      style={isReply ? { padding: "1rem 2rem 1rem 8rem" } : {}}
      {...(onShowOptions ? { onTouchStart, onTouchEnd } : {})}
    >
      <button onClick={() => navigate("right", participantURL)}>
        <Link href={participantURL}>
          <Avatar size="4rem" src={senderProfile?.image} className="mr-20" />
        </Link>
      </button>
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          {isHome && !isReply && !profile ? (
            <Link
              href={navigation.toSpace({
                space: spaceInfo?.slug,
                spaceType: spaceInfo?.spaceType,
                queryParams: {
                  [SearchParams.MESSAGE_POINTER]: _id!,
                },
              })}
              className={styles.post__space}
            >
              {spaceInfo?.name}
            </Link>
          ) : null}
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>{senderProfile?.displayName}</h4>
              <a></a>

              {createdAt ? (
                <TippyTooltip content={formatDateDetails(createdAt)}>
                  <span className="ml-10 mr-10">
                    {format(new Date(+createdAt), "h:mm a")}
                  </span>
                </TippyTooltip>
              ) : (
                ""
              )}

              {siblingMessage?.senderProfile?.displayName && (
                <span>(@{siblingMessage?.senderProfile?.displayName})</span>
              )}
            </div>
            {hasActions && (
              <div id="post" className={styles.post__action}>
                <IconButton
                  icon={isPinned ? faThumbTackSolid : faThumbTack}
                  size={25}
                  iconSize={15}
                  style={isPinned ? { visibility: "visible", opacity: 1 } : {}}
                  onClick={() => onPinMessage(message)}
                />
                <EmojiKeyboard id={_id!} onReact={onReact} />
                <IconButton
                  icon={faReply}
                  size={25}
                  iconSize={15}
                  onClick={onReply}
                />
                {senderProfile?._id === userId && (
                  <Menu
                    items={[
                      ...(senderProfile?._id === userId
                        ? [
                            {
                              title: "Edit",
                              icon: faEdit,
                              handler: () => onEdit(message),
                            },
                            {
                              title: "Delete",
                              icon: faTrash,
                              handler: () => onDelete(_id!, spaceInfo?.slug!),
                            },
                          ]
                        : []),
                    ]}
                  >
                    <IconButton icon={faEllipsis} size={25} iconSize={15} />
                  </Menu>
                )}
              </div>
            )}
          </header>
          <p
            className={styles.post__message}
            dangerouslySetInnerHTML={{ __html: output }}
          />
        </div>
        {link && <LinkPreview {...link} />}
        {/* {images && images.length > 0 ? (
          <Images images={images as Image[]} onModal={onModal} />
        ) : null}
        {files && files.length > 0 ? (
          <Files files={files} onModal={onModal} />
        ) : null} */}
        {emojis && emojis.length > 0 ? (
          <Emojis id={_id!} emojis={emojis} onReact={onReact} />
        ) : null}
        <ul className={styles.menu}></ul>
      </div>
    </article>
  );
};

export default Post;

const PostSkeleton = () => {
  return (
    <div className={styles.postSkeleton}>
      <div className={styles.postSkeleton__image}>
        <Skeleton circle width={40} height={40} />
      </div>
      <div className={styles.postSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  );
};

Post.Skeleton = PostSkeleton;
