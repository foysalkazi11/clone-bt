import { useMutation, useQuery } from "@apollo/client";
import {
  faBarsStaggered,
  faCommentLines,
  faEllipsisV,
  faFolders,
  faPen,
  faPlus,
  faTimes,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import React, { Fragment, useMemo, useState } from "react";
import styles from "./BlogList.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { DELETE_SPACE_BLOG, GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";
import routes from "routes";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import {
  BlogsQuery,
  FileBundleSortEnum,
  LinkTypeEnum,
  MediaTypeEnum,
} from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import usePanelNavigation from "hooks/usePanelNavigation";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import createNumArray from "utils/arrar/createNumArray";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useRoom } from "context/Room.context";
import { usePanel } from "context/Panel.context";
import useShelf, { useShelves } from "hooks/api/useShelf";
import useStream from "hooks/api/useStream";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import useDebounce from "hooks/useDebounce";
import ToggleGridAndList from "@atomic/atoms/ToggleGridAndList/ToggleGridAndList.component";
import { getImage, ImageSkeleton } from "../contents/ContentList.component";
import { useParams, useRouter } from "next/navigation";
import { useMeetupContext } from "context/Meetup.context";
import BlogDetails from "@atomic/pages/blog/details/page";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { getAvatarPath } from "configs/images";
import { useTenant } from "context/Tenant.context";
const numberArray = createNumArray(6);
type TBlogView = "pageView" | "modalView";

type TSingleBlog = BlogsQuery["getAllSpaceBlogs"]["blogs"][number] & {
  view?: TBlogView;
};

const BlogList = ({ view = "pageView" }: { view?: TBlogView }) => {
  const { id } = useSpace();
  const { slug: roomId, isRoom } = useRoom();
  const navigation = useNavigation();
  const navigate = usePanelNavigation("center");
  const [searchTerm, setSearchTerm] = useState("");
  const { isMeetup, meetupId } = useMeetupContext();
  // const [mediaType, setMediaType] = useState<MediaTypeEnum>(MediaTypeEnum.All);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.NewFirst,
  );
  const [showGridView, setShowGridView] = useState(true);
  const [modal, setModal] = useState(false);
  const [modalContent, setModalContent] = useState<TSingleBlog | null>(null);

  const handleShowModal = (content: TSingleBlog) => {
    setModal(true);
    setModalContent(content);
  };

  const handleHideModal = () => {
    setModal(false);
    setModalContent(null);
  };

  const query = useDebounce(searchTerm, 500);
  const { data, loading } = useQuery(GET_SPACE_BLOGS, {
    variables: {
      input: {
        spaceId: id,
        roomSlug: roomId,
        filter: { searchTerm: query },
        sortBy,
      },
    },
  });

  const blogs = data?.getAllSpaceBlogs.blogs ?? [];
  return (
    <Fragment>
      <BlogModalView
        show={modal}
        handleHideModal={handleHideModal}
        content={modalContent}
      />
      <Actionbar
        hasSearch
        title="Blogs"
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
      >
        {view === "pageView" && (
          <Link
            className="mr-10"
            href={navigation.toSpace({
              page: routes.library.blogs,
              extension: ["blog/create"],
            })}
          >
            <IconButton icon={faPlus} variant="outline" />
          </Link>
        )}
      </Actionbar>

      <div className={styles.wrapper}>
        <div className={styles.actions}>
          <span>{blogs?.length || 0} Results</span>
          <ToggleGridAndList
            showGridView={showGridView}
            setShowGridView={setShowGridView}
          />
          <SortBy onChange={(sortBy) => setSortBy(sortBy)} sortBy={sortBy} />
        </div>

        <div
          className={
            styles[
              showGridView ? "blogGridViewContainer" : "blogListViewContainer"
            ]
          }
        >
          {loading ? (
            <BlogListSkeleton />
          ) : (
            blogs?.map((blog) => (
              <BlogView
                key={blog?._id}
                {...blog}
                view={view}
                handleShowModal={handleShowModal}
                blogView={
                  showGridView
                    ? "blogGridViewContainer"
                    : "blogListViewContainer"
                }
              />
            ))
          )}
        </div>
      </div>
    </Fragment>
  );
};

const BlogListSkeleton = () =>
  numberArray.map((num) => <BlogView.Skeleton key={num} />);

const useBlogFunctionality = (props: TSingleBlog) => {
  const { __typename, _id, slug, spaceId } = props;
  const { isHome, space } = useSpace();
  const { slug: roomId, isRoom } = useRoom();
  const { isMeetup, meetupId } = useMeetupContext();
  const shelves = useShelves();
  const addToShelf = useShelf(shelves);
  const { addToStream } = useStream();
  const { toSpace } = useNavigation();
  const blogRoute = toSpace(
    {
      spaceType: spaceId.spaceType,
      space: spaceId.slug,
      page: routes.library.blogs,
      extension: [slug],
    },
    isRoom,
    isMeetup,
  );
  const blogCommentsRoute = toSpace(
    {
      page: routes.library.blogs,
      extension: [`comments/${_id}`],
    },
    isRoom,
    isMeetup,
  );

  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: { input: { spaceId: spaceId.slug, roomSlug: roomId } },
        },
        (prevCache) => {
          if (!prevCache) return;
          cache.evict({ id: `${__typename}:${_id}` });
          return {
            getAllSpaceBlogs: {
              ...prevCache.getAllSpaceBlogs,
              blogs: prevCache.getAllSpaceBlogs.blogs?.filter((blog) => {
                return blog._id !== _id;
              }),
            },
          };
        },
      );
    },
  });

  const menuItems: TMenu[] = useMemo(() => {
    const onDeleteBlog = () => {
      deleteBlog({
        variables: {
          input: {
            spaceId: spaceId.slug,
            spaceBlogId: slug,
          },
        },
      });
    };

    return [
      ...(shelves?.length
        ? [
            {
              title: "Add to Shelf",
              icon: faFolders,
              submenu: shelves.map(({ archiveInfo: folder }) => ({
                title: folder.archiveName,
                icon: faFolders,
                isSelected: folder.files?.includes(_id || ""),
                handler: () =>
                  addToShelf({
                    spaceBlogIds: [_id],
                    archiveId: folder._id,
                    spaceId: spaceId.slug,
                    // files: [
                    //   {
                    //     _id: _id!,
                    //     mediaType: MediaTypeEnum.Link,
                    //     linkType: LinkTypeEnum.Blog,
                    //     spaceId: spaceId.slug || "",
                    //     createdAt: props.createdAt,
                    //     // roomId: roomInfo?._id,
                    //     url: "",
                    //     name: props.title || "",
                    //     title: props.title || "",
                    //     image: props.coverImage || `/assets/images/placeholder/blog.png`,
                    //   },
                    // ],
                  }),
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
              handler: () =>
                addToStream({
                  content: "",
                  space: spaceId.slug,
                  linkUrls: [_id],
                  // blogIds: [_id],
                }),
            },
          ]),
      {
        icon: faPen,
        title: "Edit",
        url: `${blogRoute}/edit`,
      },
      {
        icon: faTrash,
        title: "Delete",
        handler: onDeleteBlog,
      },
    ];
  }, [
    _id,
    addToShelf,
    addToStream,
    blogRoute,
    isHome,
    shelves,
    spaceId.slug,
    deleteBlog,
    slug,
  ]);

  return {
    menuItems,
    blogRoute,
    blogCommentsRoute,
  };
};

const BlogView = (
  props: TSingleBlog & {
    blogView: "blogGridViewContainer" | "blogListViewContainer";
    handleShowModal?: (content: TSingleBlog) => void;
  },
) => {
  const {
    title,
    author,
    createdAt,
    coverImage,
    blogView = "blogGridViewContainer",
    handleShowModal,
  } = props;
  const { slug: tenantSlug } = useTenant();
  const { navigate } = usePanel();
  const { menuItems, blogRoute, blogCommentsRoute } =
    useBlogFunctionality(props);
  const router = useRouter();

  const handleNavigateBlogDetails = (props: TSingleBlog) => {
    if (props.view === "modalView") {
      console.log({ buttonClick: props });
      handleShowModal?.(props);
    } else {
      navigate("center", blogRoute);
      router.push(blogRoute);
    }
  };

  return (
    <article
      className={`${styles[`${blogView}__contentContainer`]}`}
      onClick={() => handleNavigateBlogDetails(props)}
    >
      <img
        className={`${styles[`${blogView}__coverImage`]}`}
        src={coverImage || `/assets/images/placeholder/blog.png`}
        alt={title}
      />

      <div className={`${styles[`${blogView}__content`]}`}>
        <button className={`${styles[`${blogView}__title`]}`}>
          <h2
            className={`truncate ${blogView === "blogGridViewContainer" ? "line-clamp-two" : "line-clamp-one"}`}
          >
            {title}
          </h2>
        </button>
        {/* <p>{description}</p> */}
        <footer className={`${styles[`${blogView}__footer`]}`}>
          <div className="flex ai-center gap-10">
            <Avatar
              src={getAvatarPath(tenantSlug, author._id, { domain: true })}
              size="2.4rem"
            />
            <span>{convertToRelativeTime(createdAt)}</span>
          </div>
          <div className="flex ai-center gap-20">
            <Icon
              className="pointer"
              icon={faCommentLines}
              onClick={(e) => {
                router.push(blogCommentsRoute);
                e.stopPropagation();
              }}
            />

            <Menu items={menuItems}>
              <Icon icon={faEllipsisV} />
            </Menu>
          </div>
        </footer>
      </div>
    </article>
  );
};

const BlogModalView = ({
  handleHideModal,
  show,
  content,
}: {
  show: boolean;
  handleHideModal?: () => void;
  content: TSingleBlog | null;
}) => {
  const params = useParams() as {
    tenant: string;
    spaceType: string;
    space: string;
    room?: string;
    meetup?: string;
  };

  return (
    <>
      <Modal className={styles.viewer} show={show} hideModal={handleHideModal}>
        <header className={styles.viewer__header}>
          <IconButton
            icon={faTimes}
            variant="outline"
            onClick={handleHideModal}
            className="mr-10"
          />
          {/* {mediaType === MediaTypeEnum.Link ? (
            <img
              src={linkMetaData?.platform?.favicon!}
              alt={linkMetaData?.platform?.name!}
              height={32}
              width={32}
              className="mr-10"
            />
          ) : (
            <Icon size={32} className="mr-10">
              {icon}
            </Icon>
          )}
          <h3 className={`truncate line-clamp-two`}>{name}</h3>
          <div className="flex ai-center">
            <IconButton
              style={{ marginRight: "0.5rem" }}
              iconSize={20}
              icon={faShareNodes}
              onClick={() => {
                navigator.share({
                  text: url || "",
                });
              }}
            /> */}
        </header>
        {/* <div className={styles.viewer__body}></div> */}
        <BlogDetails
          /* @ts-ignore */
          params={{ ...params, blogId: (content?.slug as string) || "" }}
        />
      </Modal>
    </>
  );
};

// const BlogSkeleton = () => {
//   return (
//     <div className={styles.blogSkeleton}>
//       <Skeleton line={1} width={"50%"} />
//       <div className={styles.blogSkeleton__content}>
//         <Skeleton line={1} width={"100%"} />
//         <Skeleton line={1} width={"75%"} />
//       </div>
//       <Skeleton circle width={20} height={20} />
//     </div>
//   );
// };

BlogView.Skeleton = ImageSkeleton;

export default BlogList;
