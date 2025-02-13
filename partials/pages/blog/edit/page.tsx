"use client";
import { useMutation, useQuery } from "@apollo/client";
import { useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import styles from "./page.module.scss";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import {
  CREATE_SPACE_BLOG,
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";

import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import parseImage from "@atomic/molecules/Editor/utils/parseImage";
import getUserName from "utils/string/userName";
import { getAvatarPath } from "configs/images";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import Datefield from "@atomic/atoms/Forms/datepicker/Datepicker.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { format, formatISO, parseISO } from "date-fns";
import { blogSchema, TBlog } from "./types";
import useStatus from "./hooks/useStatus";
import TiptapEditor from "./partials/Editor";
import { CreateEditSpaceBlog } from "@type/graphql";

interface BlogDetailsProps {
  params: {
    tenant: string;
    blogId: string;
    actionType: "edit" | "create";
  };
}

const BlogEditor = (props: BlogDetailsProps) => {
  const { params } = props;
  const { blogId: blog_id, actionType } = params;

  const searchParams = useSearchParams();

  const isEdit = actionType === "edit";
  const blogId = blog_id || searchParams.get("blogId");

  const { id: space } = useSpace();
  const { slug: roomId } = useRoom();
  const { name, id } = useUser();
  const pathname = usePathname();
  const router = useRouter();

  const hookForm = useForm<TBlog>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      description: "",
      publishDate: new Date(),
    },
    mode: "onChange",
  });

  console.log(hookForm.formState.dirtyFields, hookForm.formState.errors);

  const [editId, setEditId] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const [isDraft, setIsDraft] = useState(false);
  const [type, setType] = useState<"Blog" | "Doc">("Blog");
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId || "",
      },
    },
    skip: !blog_id || actionType !== "edit",
    fetchPolicy: "network-only",
    onCompleted(data) {
      if (!data) return;
      const blog = data.getASpaceBlogById;
      const content = JSON.parse(blog?.body!);

      hookForm.reset({
        title: blog.title,
        description: blog.description || "",
        publishDate: parseISO(blog.publishDate),
        body: content,
      });

      setType(blog.type as any);

      // editor?.commands.setContent(content);
      setIsEditMode(true);
    },
  });

  const blog = data?.getASpaceBlogById ?? null;

  const [createBlog, { loading: createLoading }] = useMutation(
    CREATE_SPACE_BLOG,
    {
      update(cache, { data }) {
        if (!data) return;
        const createNewSpaceBlog = data.createNewSpaceBlog;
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
            return {
              getAllSpaceBlogs: {
                ...prevCache?.getAllSpaceBlogs!,
                blogs: [
                  ...(prevCache?.getAllSpaceBlogs.blogs || []),
                  createNewSpaceBlog,
                ],
              },
            };
          },
        );
      },
    },
  );

  const [editBlog, { loading: editLoading }] = useMutation(EDIT_SPACE_BLOG, {
    refetchQueries: [GET_ARCHIVES],
  });

  const onSubmit = async (data: TBlog, props: { [key: string]: string }) => {
    console.log(data, props);
    // const body = JSON.stringify(data.body);
    // if (!body) return;

    // const coverImage = parseImage(editor);
    const blogData: CreateEditSpaceBlog = {
      title: data.title,
      description: data.description,
      type: type,
      publishDate: formatISO(data.publishDate!),
      author: id,
      // // coverImage,
      ...props,
    };
    if (isEditMode && blogId) {
      await editBlog({
        variables: {
          input: {
            spaceId: space,
            editId: blogId,
            editableObject: blogData,
          },
        },
      });
      // toastSuccess("Blog edited successfully");
      // router.push(
      //   navigator.toSpace({
      //     page: routes.library.blogs,
      //     extension: [blogId],
      //   }),
      // );
    } else {
      const blog = await createBlog({
        variables: {
          input: {
            ...blogData,
            spaceSlug: space,
            title: blogData.title!,
          },
        },
      });
      setIsEditMode(true);
      router.push(`${pathname}?blogId=${blog.data?.createNewSpaceBlog.slug}`);

      // if (publishType === "Publish") {
      //   toastSuccess("Blog published successfully");
      // } else {
      // }
      // if (blog.data)
      //   window.location.replace(
      //     navigator.toSpace({
      //       page: routes.library.blogs,
      //       extension: [blog?.data?.createNewSpaceBlog.slug],
      //     }),
      //   );
    }
  };

  const state = useStatus(hookForm, onSubmit);

  async function onDraftPublish(data: TBlog) {
    setSaving(true);
    // await onSubmit("Draft", data);
  }
  async function onPublish(data: TBlog) {
    setPublishing(true);
    // await onSubmit("Publish", data);
  }

  return (
    <FormProvider {...hookForm}>
      <div className={styles.editor}>
        <header className={styles.editor__header}>
          <section className={styles.editor__action}>
            {state?.status ? <span>{state.status}</span> : <i>&nbsp;</i>}
            <div>
              <button
                className={styles.editor__btn_publish}
                onClick={hookForm.handleSubmit(onPublish)}
                disabled={state?.action.disabled}
              >
                {createLoading || editLoading ? (
                  <Spinner />
                ) : (
                  state?.action.label
                )}
              </button>
            </div>
          </section>
          <section className={styles.editor__meta}>
            <div className={styles.editor__info}>
              <Avatar
                src={getAvatarPath(
                  params.tenant,
                  isEdit ? blog?.author._id! : id,
                  {
                    domain: true,
                  },
                )}
                size="3.5rem"
                className="mr-10"
              />
              <div>
                <h4>{isEdit ? getUserName(blog?.author) : name}</h4>
                {isEdit && <p>{convertToRelativeTime(blog?.createdAt)}</p>}
              </div>
            </div>
            <fieldset className={styles.editor__type}>
              <label>Type</label>
              <RadioButton
                options={["Blog", "Doc"]}
                selected={type}
                onChange={(e) => {
                  setType(e.target.value as "Blog" | "Doc");
                }}
              />
            </fieldset>
            <Datefield name="publishDate" />
          </section>
          <section className="mt-20">
            <Textfield name="title" label="Title" className="mb-20" />
            <Textarea
              name="description"
              label="Description"
              style={{ minHeight: 80 }}
            />
          </section>
        </header>
        <TiptapEditor control={hookForm.control} />
      </div>
    </FormProvider>
  );
};

export default BlogEditor;
