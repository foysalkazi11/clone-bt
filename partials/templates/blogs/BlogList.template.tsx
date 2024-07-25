import { useMutation, useQuery } from "@apollo/client";
import {
  faArrowDownArrowUp,
  faBarsStaggered,
  faEllipsisV,
  faFolders,
  faPen,
  faPlus,
  faShelves,
  faTrash,
  faUserPlus,
} from "@fortawesome/pro-light-svg-icons";
import Link from "next/link";
import React, { Fragment, useState } from "react";

import styles from "./BlogList.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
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
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { useRoom } from "context/Room.context";
import { usePanel } from "context/Panel.context";
import useShelf, { useShelves } from "hooks/api/useShelf";
import useStream from "hooks/api/useStream";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import useDebounce from "hooks/useDebounce";
import { useParams } from "next/navigation";
const numberArray = createNumArray(5);

const BlogList = () => {
  const { id } = useSpace();
  const { slug: roomId } = useRoom();
  const navigation = useNavigation();
  const navigate = usePanelNavigation("center");

  const params = useParams();
  console.log(params);

  const [searchTerm, setSearchTerm] = useState("");
  const [mediaType, setMediaType] = useState<MediaTypeEnum>(MediaTypeEnum.All);
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );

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
      <Actionbar hasSearch title="Blogs">
        <Link
          className="mr-10"
          href={navigation.toSpace({
            page: routes.library.blogs,
            extension: ["blog/create"],
          })}
        >
          <IconButton
            variant="outline"
            icon={faPlus}
            onClick={() =>
              navigate(
                navigation.toSpace({
                  page: routes.library.blogs,
                  extension: ["blog/create"],
                }),
              )
            }
          />
        </Link>
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
      </Actionbar>

      <div className={styles.wrapper}>
        <div className={styles.actions}>
          <span>{blogs?.length || 0} Results</span>
          <SortBy onChange={(sortBy) => setSortBy(sortBy)} sortBy={sortBy} />
        </div>
        {loading ? (
          <BlogListSkeleton />
        ) : (
          blogs?.map((blog) => <Blog key={blog?._id} {...blog} />)
        )}
      </div>
    </Fragment>
  );
};

const BlogListSkeleton = () =>
  numberArray.map((num) => <Blog.Skeleton key={num} />);

const Blog = (props: BlogsQuery["getAllSpaceBlogs"]["blogs"][number]) => {
  const {
    __typename,
    _id,
    slug,
    title,
    description,
    author,
    spaceId,
    createdAt,
  } = props;
  const { isHome } = useSpace();
  const { slug: roomId } = useRoom();

  const shelves = useShelves();
  const addToShelf = useShelf(shelves);

  const { addToStream } = useStream();

  const { navigate } = usePanel();
  const { toSpace } = useNavigation();
  const blogRoute = toSpace({
    spaceType: spaceId.spaceType,
    space: spaceId.slug,
    page: routes.library.blogs,
    extension: [slug],
  });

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

  return (
    <article className={styles.blog}>
      <div className={styles.blog__content}>
        <button onClick={() => navigate("center", blogRoute)}>
          <Link href={blogRoute}>{title}</Link>
        </button>
        <p>{description}</p>
        <div className={styles.blog__details}>
          <Avatar src={author.image!} size="2rem" className="mr-10" />
          <span>{convertToRelativeTime(createdAt)}</span>
        </div>
      </div>
      <Menu
        items={[
          ...(shelves?.length
            ? [
                {
                  title: "Add to Shelf",
                  icon: faShelves,
                  submenu: shelves.map((folder) => ({
                    title: folder.archiveName,
                    icon: faFolders,
                    isSelected: folder.files?.includes(_id || ""),
                    handler: () =>
                      addToShelf({
                        spaceBlogIds: [_id],
                        archiveId: folder._id,
                        spaceId: spaceId.slug,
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
                      linkData: {
                        link: _id,
                        linkType: LinkTypeEnum.Blog,
                      },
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
        ]}
      >
        <IconButton icon={faEllipsisV} variant="fade" size={25} iconSize={18} />
      </Menu>
    </article>
  );
};

const BlogSkeleton = () => {
  return (
    <div className={styles.blogSkeleton}>
      <Skeleton line={1} width={"50%"} />
      <div className={styles.blogSkeleton__content}>
        <Skeleton line={1} width={"100%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
      <Skeleton circle width={20} height={20} />
    </div>
  );
};

Blog.Skeleton = BlogSkeleton;

export default BlogList;
