"use client";
import { useMutation, useQuery } from "@apollo/client";
import { useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, { useEffect, useRef, useState } from "react";

import styles from "./page.module.scss";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import {
  CREATE_SPACE_BLOG,
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";
import DocumentEditor from "@atomic/molecules/Editor/Document";

import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";

import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import parseImage from "@atomic/molecules/Editor/utils/parseImage";
import getUserName from "utils/string/userName";
import { getAvatarPath } from "configs/images";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import { LinkEmbed } from "library/tiptap/LinkEmbed";
import { ImageEditor } from "library/tiptap/ImageEditor";
import Datefield from "@atomic/atoms/Forms/datepicker/Datepicker.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { format, formatISO, parseISO } from "date-fns";

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  publishDate: z.date().nullable(),
});
type TBlog = z.infer<typeof blogSchema>;
const blogDefault: TBlog = {
  title: "",
  description: "",
  publishDate: new Date(),
};

interface BlogDetailsProps {
  params: {
    tenant: string;
    blogId: string;
    actionType: "edit" | "create";
  };
}

const BlogEditor = (props: BlogDetailsProps) => {
  const router = useRouter();
  const { params } = props;
  const { blogId, actionType } = params;

  const isEdit = actionType === "edit";

  const { id: space } = useSpace();
  const { slug: roomId } = useRoom();
  const { name, id } = useUser();
  const navigator = useNavigation();

  const hookForm = useForm<TBlog>({
    resolver: zodResolver(blogSchema),
    defaultValues: blogDefault,
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [isDraft, setIsDraft] = useState(false);
  const [type, setType] = useState<"Blog" | "Doc">("Blog");
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TiptapLink.configure({
        openOnClick: false,
      }),
      LinkEmbed,
      ImageEditor,
    ],
    autofocus: true,
    content: {
      type: "doc",
      content: [
        {
          type: "paragraph",
        },
      ],
    },
    onUpdate() {
      // Switching to draft mode if user modifies any content
      if (!isDraft) {
        setIsDraft(true);
      }
    },
  });

  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
    skip: !blogId || !editor || actionType !== "edit",
    fetchPolicy: "network-only",
    onCompleted(data) {
      if (!data) return;
      const blog = data.getASpaceBlogById;

      hookForm.reset({
        title: blog.title,
        description: blog.description || "",
        publishDate: parseISO(blog.publishDate),
      });

      setType(blog.type as any);

      const content = JSON.parse(blog?.body!);
      editor?.commands.setContent(content);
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

  const onSubmit = async (publishType: "Draft" | "Publish", data: TBlog) => {
    if (!editor) return;

    const body = JSON.stringify(editor.getJSON());
    if (!body) return;

    const coverImage = parseImage(editor);
    const blogData = {
      title: data.title,
      description: data.description,
      type: type,
      publishDate: formatISO(data.publishDate!),
      body,
      coverImage,
      isDraft: publishType === "Draft",
    };
    if (isEditMode) {
      await editBlog({
        variables: {
          input: {
            spaceId: space,
            editId: blogId,
            editableObject: blogData,
          },
        },
      });
      toastSuccess("Blog edited successfully");
      router.push(
        navigator.toSpace({
          page: routes.library.blogs,
          extension: [blogId],
        }),
      );
    } else {
      const blog = await createBlog({
        variables: {
          input: {
            spaceSlug: space,
            ...blogData,
          },
        },
      });
      toastSuccess("Blog created successfully");
      if (blog.data)
        window.location.replace(
          navigator.toSpace({
            page: routes.library.blogs,
            extension: [blog?.data?.createNewSpaceBlog.slug],
          }),
        );
    }
  };

  async function onDraftPublish(data: TBlog) {
    setSaving(true);
    await onSubmit("Draft", data);
  }
  async function onPublish(data: TBlog) {
    setPublishing(true);
    await onSubmit("Publish", data);
  }

  return (
    <FormProvider {...hookForm}>
      <div className={styles.editor}>
        <header className={styles.editor__header}>
          <section className={styles.editor__action}>
            <span>
              {isDraft
                ? "Draft"
                : data?.getASpaceBlogById.isDraft
                  ? "Saved"
                  : "Published"}
            </span>
            <div>
              <button
                className={styles.editor__btn_draft}
                onClick={hookForm.handleSubmit(onDraftPublish)}
                disabled={!Boolean(editor?.state.doc.textContent.trim().length)}
              >
                {false ? <Spinner /> : "Save Draft"}
              </button>
              <button
                className={styles.editor__btn_publish}
                onClick={hookForm.handleSubmit(onPublish)}
                disabled={!Boolean(editor?.state.doc.textContent.trim().length)}
              >
                {createLoading || editLoading ? <Spinner /> : "Publish"}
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
        <DocumentEditor
          height={`calc(100vh - (var(--header) + var(--center-panel-header) + ${headerHeight} + ${toolbarHeight})`}
          editor={editor}
        />
      </div>
    </FormProvider>
  );
};

const headerHeight = "33rem";
const toolbarHeight = "5rem";

export default BlogEditor;
