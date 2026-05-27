import { format, parseISO } from "date-fns";
import React, { Fragment } from "react";
import styles from "./Post.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faThumbTack,
  faReply,
  faEdit,
  faTrash,
  faEllipsis,
  faFolders,
  faMessagePen,
} from "@fortawesome/pro-regular-svg-icons";
import {
  faLock,
  faThumbTack as faThumbTackSolid,
  faHeadphones,
} from "@fortawesome/pro-solid-svg-icons";
import useEditorContent from "hooks/utils/useEditorContent";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import EmojiKeyboard, { Emojis } from "./partials/Emoji";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { useUser } from "context/Auth.context";
import { EmojiClickData } from "emoji-picker-react";
import { MessageParams } from "@atomic/organism/Threads/types";
import TippyTooltip from "library/tippy";
import { usePanel } from "context/Panel.context";
import { useParams, useRouter } from "next/navigation";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { RoleAccessEnum } from "@type/graphql";
import { useUpdateCampaign } from "hooks/api/useShop";
import { ContentFragment } from "@type/graphql";
import Content from "../Content/Content.component";
import imagePaths from "configs/images";
import { useTenant } from "context/Tenant.context";
import Icon from "@atomic/atoms/Icon/Icon.component";
import getDateAgo from "utils/date/getDateAgo";
import getUserName from "utils/string/userName";
import { UserPopupMenu } from "@atomic/organism/UserMenu/User.component";
import { faWifi } from "@fortawesome/pro-regular-svg-icons";
import useGetUserOnlineStatue from "hooks/api/user/useGetUserOnlineStatus";
import { useShopLinksFromContent } from "hooks/utils/useShopLinksFromContent";
import { ShopRichLinkCard } from "../Editor/partials/ShopRichLinkCard";
import { useGalleryLinksFromContent } from "hooks/utils/useGalleryLinksFromContent";
import { GalleryRichLinkCard } from "../Editor/partials/GalleryRichLinkCard";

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

export interface PostProps extends Message {
  /** If the post is a comment */
  isComment?: boolean;
  /** If the post is a reply */
  isReply?: boolean;
  /** To track the last post */
  postRef?: any;
  /** To show action menu */
  hasActions?: boolean;
  /** To show the date of the post */
  sameDay?: boolean;
  /** Handler for opening file or image in modal */
  onModal?: (context: ContentFragment) => void;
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
  /** Suppress avatar + name header for same-sender stacked messages */
  hideHeader?: boolean;
  /** Render as DM bubble layout (left/right, self vs other) */
  isDm?: boolean;
}

const Post = (props: PostProps) => {
  const {
    isReply,
    isComment,
    sameDay,
    postRef,
    hasActions = true,
    hideHeader = false,
    isDm = false,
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
    senderInfo,
    adminSenderInfo,
    replySiblingParentId,
    spaceInfo,
    createdAt,
    content,
    isPinned,
    links,
    emojis,
    inheritance,
    mediaId,
    blogInfo,
    files,
    messageAsAdmin,
  } = message;

  // const userInfo = adminSenderInfo || senderInfo;
  const userInfo = senderInfo;

  const { profile, tenant: tenantSlug, space: spaceSlug, room: roomSlug } = useParams<MessageParams>();
  const { id: userId } = useUser();
  const isSelf = isDm && userInfo?._id === userId;
  const { id: tenant } = useTenant();
  const status = useGetUserOnlineStatue();
  const { navigate, openPanel, openShop } = usePanel();
  const router = useRouter();
  const navigation = useNavigation();
  const { currentSettingAccess } = useUserRoleAccess();
  const { updateCampaign } = useUpdateCampaign();
  const isAdmin = currentSettingAccess?.root !== RoleAccessEnum.Na;

  const output = useEditorContent(content!);
  const shopLinks = useShopLinksFromContent(content);
  const galleryLinks = useGalleryLinksFromContent(content);

  // Build shop URL directly — used for product (non-campaign) links
  const shopUrl = `/${tenantSlug}/${spaceSlug}/${roomSlug}/shop`;

  const handleShopCardClick = (campaignId?: string): void => {
    openPanel("right");
    if (campaignId) {
      openShop(campaignId);
    } else {
      router.push(shopUrl);
    }
  };

  const handlePinCampaign = async (campaignId: string): Promise<void> => {
    // publishCampaign has a backend CastError on deployments — use updateCampaign to set isPublished directly
    await updateCampaign(campaignId, { isPublished: true });
  };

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

  const participantURL = userInfo?._id
    ? navigation.toSpace({
        page: routes.library.participants,
        extension: [userInfo._id],
      })
    : "";

  const date = parseISO(createdAt);
  return (
    <article
      ref={postRef}
      className={[
        styles.post,
        hideHeader ? styles["post--stacked"] : "",
        isSelf ? styles["post--dm-self"] : isDm ? styles["post--dm-other"] : "",
      ].filter(Boolean).join(" ")}
      style={
        isReply ? { padding: "0.6250rem 1.2500rem 0.6250rem 5.0000rem" } : {}
      }
      {...(onShowOptions ? { onTouchStart, onTouchEnd } : {})}
    >
      {hideHeader ? (
        <div className={styles.post__stack_time}>{format(date, "h:mm")}</div>
      ) : isSelf ? null : (
        <button onClick={() => navigate("right", participantURL)}>
          <TippyTooltip
            content={<UserPopupMenu userInfo={userInfo} />}
            interactive={true}
          >
            <Link href={participantURL}>
              <Avatar
                size="2.5000rem"
                src={
                  messageAsAdmin
                    ? userInfo?.image ||
                      imagePaths.profile(tenant, userInfo?._id ?? "", "avatar", true)
                    : imagePaths.profile(tenant, userInfo?._id ?? "", "avatar", true)
                }
                className="mr-5"
              />
            </Link>
          </TippyTooltip>
        </button>
      )}
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          {!hideHeader && inheritance?.link && !isReply && !isComment && !profile && (
            <TippyTooltip content={inheritance.breadcrumb}>
              <Link href={inheritance?.link} className={styles.post__space}>
                {mediaId && (
                  <Icon icon={faFolders} size={16} className="mr-1" />
                )}
                {blogInfo && (
                  <Icon icon={faMessagePen} size={16} className="mr-1" />
                )}
                {inheritance?.source}
              </Link>
            </TippyTooltip>
          )}
          {!hideHeader && <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>
                {`${getUserName(userInfo)} ${adminSenderInfo ? `(Admin)` : ""}`}
                {props.isPrivate && (
                  <Icon
                    icon={faLock}
                    size={12}
                    className="ml-1"
                    color="primary"
                  />
                )}
              </h4>
              {status[senderInfo?._id || ""]?.isInMeet && (
                <Icon
                  icon={faWifi}
                  size={14}
                  color="var(--color-accepted)"
                  style={{ transform: "rotate(45deg)" }}
                />
              )}
              <a></a>
              {createdAt ? (
                <TippyTooltip content={getDateAgo(date)}>
                  <span className="ml-2 mr-2">{format(date, "h:mm a")}</span>
                </TippyTooltip>
              ) : (
                ""
              )}
              {replySiblingParentId?.senderInfo?.displayName && (
                <span>(@{getUserName(replySiblingParentId?.senderInfo)})</span>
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
                {userInfo?._id === userId && (
                  <Menu
                    items={[
                      ...(userInfo?._id === userId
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
          </header>}
          <p
            className={[
              styles.post__message,
              isDm ? styles["post__message--bubble"] : "",
            ].filter(Boolean).join(" ")}
            dangerouslySetInnerHTML={{ __html: output }}
          />

          {shopLinks.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.5rem" }}>
              {shopLinks.map((link, i) => (
                <ShopRichLinkCard
                  key={`${link.linkType}-${link.entityId}-${i}`}
                  linkType={link.linkType}
                  entityId={link.entityId}
                  onClick={link.linkType === "campaign" ? () => handleShopCardClick(link.entityId) : () => handleShopCardClick()}
                  isAdmin={isAdmin && link.linkType === "campaign"}
                  onPin={link.linkType === "campaign" ? () => handlePinCampaign(link.entityId) : undefined}
                />
              ))}
            </div>
          )}

          {galleryLinks.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.5rem" }}>
              {galleryLinks.map((galleryId) => (
                <GalleryRichLinkCard key={galleryId} galleryId={galleryId} />
              ))}
            </div>
          )}
        </div>
        <section className={styles.files}>
          {files &&
            files.length > 0 &&
            files.map((file) => (
              <Content key={file._id} content={file} onViewContent={onModal} />
            ))}
          {links &&
            links.length > 0 &&
            links.map((link) => (
              <Content key={link._id} content={link} onViewContent={onModal} />
            ))}
        </section>
        {emojis && emojis.length > 0 ? (
          <Emojis id={_id!} emojis={emojis} onReact={onReact} />
        ) : null}
      </div>
    </article>
  );
};

export default Post;
