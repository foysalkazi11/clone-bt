"use client";
import React, {
  Fragment,
  PropsWithChildren,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  faEllipsisV,
  faMessagePen,
  faPen,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import BlogEditor from "@atomic/pages/blog/edit/page";
import { useRouter } from "next/navigation";
import routes from "routes";
import { useMutation, useQuery } from "@apollo/client";
import {
  DELETE_SPACE_BLOG,
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import notification from "library/notification";
import { faEye, faEyeSlash, faSave } from "@fortawesome/pro-regular-svg-icons";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import TiptapEditor from "@atomic/pages/blog/edit/partials/Editor";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { TBlog, blogSchema } from "@atomic/pages/blog/edit/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { formatISO, parseISO } from "date-fns";

import styles from "./page.module.scss";
import { functions } from "lodash";
import { parseImageFromJson } from "@atomic/molecules/Editor/utils/parseImage";
interface BlogDetailsProps {
  params: {
    blogId: string;
    actionType: "edit" | "create";
  } & Params;
}

const BlogEdit = (props: BlogDetailsProps) => {
  const { space, blogId, actionType } = props.params;

  const { slug: roomId } = useRoom();

  const router = useRouter();
  const navigate = useNavigation();
  const hookForm = useForm<TBlog>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
    },
    mode: "onChange",
  });

  const [autosave, setAutosave] = useState(false);

  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
    fetchPolicy: "network-only",
    onCompleted(data) {
      if (!data) return;
      const blog = data.getASpaceBlogById;
      const content = JSON.parse(blog?.body!);
      hookForm.reset({
        title: blog.title,
        body: content,
      });
    },
  });
  const blog = data?.getASpaceBlogById ?? null;
  const [editBlog] = useMutation(EDIT_SPACE_BLOG);
  const [deleteBlog] = useMutation(DELETE_SPACE_BLOG, {
    update(cache) {
      cache.evict({ id: `${blog?.__typename}:${blog?._id}` });
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: {
            input: {
              spaceId: space,
              roomSlug: roomId,
            },
          },
        },
        (prevCache) => {
          if (!prevCache) return;
          return {
            getAllSpaceBlogs: {
              ...prevCache.getAllSpaceBlogs,
              blogs: prevCache.getAllSpaceBlogs.blogs.filter((item) => {
                return item._id !== blog?._id;
              }),
            },
          };
        },
      );
    },
  });

  const onSubmit = useCallback(
    async (data: TBlog, isDraft: boolean) => {
      const content = JSON.stringify(data.body);
      const coverImage = parseImageFromJson(data.body);
      try {
        const response = await editBlog({
          variables: {
            input: {
              spaceId: space,
              editId: blogId,
              editableObject: {
                title: data.title,
                isPublished: blog?.isPublished || !isDraft,
                body: isDraft ? blog?.body : content,
                isDraft: isDraft,
                draftBody: content,
                coverImage: coverImage,
              },
            },
          },
        });
        if (!isDraft) {
          toastSuccess("Your blog has been published successfully!");
          window.location.replace(
            navigate.toSpace({
              page: routes.library.blogs,
              extension: [response.data?.editASpaceBlog.slug!],
            }),
          );
        }
      } catch (error) {
        console.log(error);
      }
    },
    [blog, blogId, editBlog, navigate, space],
  );

  useEffect(() => {
    //! Should handle isDirty

    const autosave = setInterval(() => {
      setAutosave(true);
    }, 60 * 1000);

    return () => {
      setAutosave(false);
      clearInterval(autosave);
    };
  }, []);

  useEffect(() => {
    if (autosave && hookForm.formState.isDirty) {
      hookForm.handleSubmit((data) => onSubmit(data, true))();
      setAutosave(false);
      hookForm.reset(undefined, { keepValues: true });
    }
  }, [autosave, hookForm, onSubmit]);

  console.log({
    isDirty: hookForm.formState.isDirty,
    state: hookForm.formState.errors,
  });
  async function onDeleteBlog() {
    try {
      await deleteBlog({
        variables: {
          input: {
            spaceId: space,
            spaceBlogId: blogId,
          },
        },
      });
      toastSuccess("Blog deleted successfully");
      router.push(navigate.toSpace({ page: routes.library.blogs }));
    } catch (error) {
      notification("error", "Failed to delete blog");
    }
  }

  async function onUnpublishBlog() {
    try {
      await editBlog({
        variables: {
          input: {
            spaceId: blog?.spaceId.slug!,
            editId: blogId,
            editableObject: {
              isPublished: false,
              isDraft: true,
            },
          },
        },
      });
      toastSuccess("Blog unpublished successfully");
      router.push(navigate.toSpace({ page: routes.library.blogs }));
    } catch (error) {
      notification("error", "Failed to unpublish blog");
    }
  }

  return (
    <Fragment>
      <AdminHeader
        middleText="Blog"
        onClose={() => {
          router.push(
            navigate.toSpace({
              page: routes.library.blogs,
              ...(actionType ? { extension: [blogId] } : {}),
            }),
          );
        }}
        middleIcon={faMessagePen}
        rightSide={
          <div className="flex">
            <IconButton icon={faEye} variant="outline" className="mr-4" />
            <IconButton icon={faSave} variant="outline" className="mr-4" />
            <Menu
              items={[
                {
                  title: "Edit",
                  icon: faPen,
                  url: navigate.toSpace({
                    page: routes.library.blogs,
                    extension: [blogId, "edit"],
                  }),
                },
                { title: "Delete", icon: faTrash, handler: onDeleteBlog },
                {
                  title: "Unpublish",
                  icon: faEyeSlash,
                  handler: onUnpublishBlog,
                },
              ]}
            >
              <IconButton
                icon={faEllipsisV}
                size={30}
                iconSize={20}
                variant="outline"
              />
            </Menu>
          </div>
        }
      />
      <FormProvider {...hookForm}>
        <div className={styles.editor}>
          <section className="px-12 pt-12 pb-4">
            <Textfield name="title" label="Title" className="mb-20" />
          </section>
          <TiptapEditor
            control={hookForm.control}
            onModify={() => {
              // if (!modified) setModified(true);
            }}
          />
        </div>
      </FormProvider>
    </Fragment>
  );
};

export default BlogEdit;
