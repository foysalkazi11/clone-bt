import { useMutation } from "@apollo/client";
import { TMenu } from "@atomic/ui/button/menu/Menu.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import {
  faFolders,
  faBarsStaggered,
  faPen,
  faTrash,
} from "@fortawesome/pro-solid-svg-icons";
import { DELETE_SPACE_BLOG, GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { MediaTypeEnum, LinkTypeEnum } from "@type/graphql";
import { useMeetupContext } from "context/Meetup.context";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import { DEFAULT_BLOG_PLACEHOLDER } from "data/icons";
import { useShelfSuggestions } from "hooks/api/useShelf";
import useNavigation from "hooks/useNavigation";
import { useProgressRouter } from "hooks/useProgressRouter";
import { useMemo } from "react";
import routes from "routes";
import addContentToStream from "utils/storage/addContentToStream";
import { TSingleBlog } from "../types";

const useBlogFunctionality = (props: TSingleBlog) => {
  const { __typename, _id, spaceId } = props;
  const { name } = useTenant();
  const { isHome } = useSpace();
  const { slug: roomId, isRoom } = useRoom();
  const { isMeetup } = useMeetupContext();
  const router = useProgressRouter();
  const { toSpace } = useNavigation();
  const blogRoute = toSpace({
    space: spaceId?.slug || "home",
    page: routes.library.blogs,
    extension: [_id],
    keepContext: true,
    keepConversationContext: true,
  });
  const blogCommentsRoute = toSpace(
    {
      page: routes.library.blogs,
      extension: [`${_id}/comments`],
    },
    isRoom,
    isMeetup,
  );

  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: { input: { spaceId: spaceId?.slug!, roomSlug: roomId } },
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
            spaceId: spaceId?.slug,
            spaceBlogId: _id,
          },
        },
      });
    };

    function getBlogMetaData() {
      return {
        blogId: _id,
        url: process.env.NEXT_PUBLIC_HOSTING_DOMAIN + blogRoute,
        name: props.title,
        description: props.description,
        type: "html",
        image: props.coverImage || DEFAULT_BLOG_PLACEHOLDER,
        mediaType: MediaTypeEnum.Link,
        linkMetaData: {
          canEmbed: true,
          platform: {
            name: name,
            favicon:
              "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/icons/blog_icon.svg",
          },
        },
        linkType: LinkTypeEnum.Blog,
      };
    }

    return [
      ...(isHome
        ? []
        : [
            {
              icon: faBarsStaggered,
              title: "Add To Stream",
              handler: () => {
                const metadata = getBlogMetaData();
                const uid = addContentToStream(metadata);
                router.push(
                  toSpace(
                    {
                      page: routes.library.blogs,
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
    isHome,
    blogRoute,
    deleteBlog,
    spaceId?.slug,
    props.title,
    props.description,
    props.coverImage,
    name,
    router,
    toSpace,
    isRoom,
    isMeetup,
  ]);

  return {
    menuItems,
    blogRoute,
    blogCommentsRoute,
  };
};

export default useBlogFunctionality;
